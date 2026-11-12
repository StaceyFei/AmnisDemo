// A scene video is already composited upstream. Reveal its decoded first
// frame, then let the browser play it without copying every frame to canvas.
export function createNpcVideoPlayback(video, { onFrame }) {
  let stopped = false, callback, animation, shown = false;
  function schedule() {
    if (stopped || shown) return;
    if (video.requestVideoFrameCallback) callback = video.requestVideoFrameCallback(reveal);
    else animation = requestAnimationFrame(reveal);
  }
  function reveal() {
    if (stopped || shown) return;
    if (video.readyState >= 2 && video.videoWidth && video.videoHeight) {
      shown = true;
      stop();
      onFrame();
    } else schedule();
  }
  function stop() {
    stopped = true;
    if (callback !== undefined) video.cancelVideoFrameCallback?.(callback);
    if (animation !== undefined) cancelAnimationFrame(animation);
    video.removeEventListener('loadeddata', reveal);
    video.removeEventListener('playing', reveal);
  }
  video.addEventListener('loadeddata', reveal);
  video.addEventListener('playing', reveal);
  reveal();
  return { stop };
}

// The RTC video has no alpha channel. Key the green reference before displaying
// any frame, so idle and speaking frames share exactly the same composition.
export function createNpcVideoCompositor(video, canvas, { chromaKey, onFrame, onError }) {
  let stopped = false, callback, animation;
  const keyed = chromaKey === '#00ff00';
  const gl = keyed ? canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true }) : null;
  let program, texture, buffer;
  let context;
  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source); gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
      gl.deleteShader(result); throw new Error('数字人透明画面初始化失败');
    }
    return result;
  }
  if (gl) {
    const vertex = shader(gl.VERTEX_SHADER, `
      attribute vec2 position; varying vec2 uv;
      void main(){uv=vec2((position.x+1.0)*0.5,(1.0-position.y)*0.5);gl_Position=vec4(position,0.0,1.0);}
    `);
    const fragment = shader(gl.FRAGMENT_SHADER, `
      precision mediump float; varying vec2 uv; uniform sampler2D frame;
      void main(){
        vec4 c=texture2D(frame,uv);
        float dominance=c.g-max(c.r,c.b);
        float alpha=1.0-smoothstep(0.08,0.35,dominance);
        c.g=mix(min(c.g,max(c.r,c.b)),c.g,alpha);
        gl_FragColor=vec4(c.rgb,alpha*c.a);
      }
    `);
    program = gl.createProgram(); gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    gl.deleteShader(vertex); gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('数字人透明画面初始化失败');
    gl.useProgram(program);
    buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    texture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  } else {
    context = canvas.getContext('2d', { willReadFrequently: keyed });
    if (!context) throw new Error('浏览器无法显示数字人画面');
  }
  function schedule() {
    if (stopped) return;
    if (video.requestVideoFrameCallback) callback = video.requestVideoFrameCallback(draw);
    else animation = requestAnimationFrame(draw);
  }
  function draw() {
    if (stopped) return;
    try {
      if (video.readyState >= 2 && video.videoWidth && video.videoHeight) {
        const scale = Math.min(1, 1440 / Math.max(video.videoWidth, video.videoHeight));
        const width = Math.round(video.videoWidth * scale), height = Math.round(video.videoHeight * scale);
        if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
        if (gl) {
          if (gl.isContextLost()) throw new Error('数字人透明画面已中断，请重新连接');
          gl.viewport(0, 0, width, height);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        } else {
          context.clearRect(0, 0, width, height); context.drawImage(video, 0, 0, width, height);
          if (keyed) {
            const image = context.getImageData(0, 0, width, height), data = image.data;
            for (let i = 0; i < data.length; i += 4) {
              const t = Math.max(0, Math.min(1, ((data[i+1] - Math.max(data[i], data[i+2])) / 255 - .08) / .27));
              const alpha = 1 - t * t * (3 - 2 * t);
              data[i+1] = Math.min(data[i+1], Math.max(data[i], data[i+2])) * (1-alpha) + data[i+1] * alpha;
              data[i+3] *= alpha;
            }
            context.putImageData(image, 0, 0);
          }
        }
        onFrame();
      }
      schedule();
    } catch (error) { stop(); onError(error); }
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    if (callback !== undefined) video.cancelVideoFrameCallback?.(callback);
    if (animation !== undefined) cancelAnimationFrame(animation);
    video.removeEventListener('loadeddata', kick);
    if (gl) { gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program); }
    canvas.width = canvas.height = 0;
  }
  function kick() {
    if (callback !== undefined) video.cancelVideoFrameCallback?.(callback);
    if (animation !== undefined) cancelAnimationFrame(animation);
    draw();
  }
  video.addEventListener('loadeddata', kick);
  // An idle stream may emit just one frame before the player is attached.
  if (video.readyState >= 2) draw(); else schedule();
  return { stop };
}
