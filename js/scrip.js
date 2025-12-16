//视频点击展开功能
document.addEventListener('DOMContentLoaded', () => {
  const videoCards = document.querySelectorAll('.video-card');
  const overlay = document.querySelector('.video-overlay');
//关闭所有展开的视频卡片
  const resetAllVideos = () => {
    videoCards.forEach(card => {
      card.classList.remove('expanded');//移除所有视频卡片的 expanded 类（收缩卡片）


    });
    overlay.classList.remove('show');//移除遮罩层的 show 类（隐藏遮罩）
    document.body.style.overflow = '';//恢复页面滚动
  };

  //为每个卡片添加点击事件
  videoCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const isExpanded = card.classList.contains('expanded');
      resetAllVideos(); 

      if (!isExpanded) {
        card.classList.add('expanded');//添加 expanded 类（展开卡片）
        overlay.classList.add('show');//添加 show 类（显示遮罩）
        document.body.style.overflow = 'hidden';//禁止页面滚动（overflow = 'hidden'）
      }
    });
  });

  //点击黑色遮罩层时调用 resetAllVideos() 关闭展开的卡片
  overlay.addEventListener('click', resetAllVideos);

//   document.addEventListener('keydown', (e) => {
//     if (e.key === 'Escape') resetAllVideos();
//   });
});