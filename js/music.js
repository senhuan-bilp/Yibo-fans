// 获取所有音乐容器
const musicContainers = document.querySelectorAll('.music-contain');

musicContainers.forEach(container => {
    const music = container.querySelector('audio');
    const visual = container.querySelector('.spinning-circle');

    let rotation = 0; // 当前旋转角度
    let animationId;// 存储动画ID，用于取消动画

    // 创建音频上下文（每个音频一个上下文）
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaElementSource(music);

    source.connect(analyser);
    analyser.connect(audioContext.destination);

    // 监听播放
    music.addEventListener('play', () => {
        audioContext.resume();
        animateRotation();
    });

    // 音乐暂停时停止动画
    music.addEventListener('pause', () => {
        cancelAnimationFrame(animationId);
    });

    function animateRotation() {
        const frequencyData = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(frequencyData);

        // 计算平均音量
        const avgVolume = frequencyData.reduce((a, b) => a + b) / frequencyData.length;

        // 根据音量调整旋转速度
        rotation += 1 + (avgVolume / 100);
        visual.style.transform = `rotate(${rotation}deg)`;

        animationId = requestAnimationFrame(animateRotation);
    }
});