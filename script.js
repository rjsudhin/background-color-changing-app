const tryMeBtn = document.querySelector('#try-me-btn')


tryMeBtn.addEventListener('click', () => {
  const fullBody = document.querySelector('body')
  fullBody.style.backgroundColor = `hsl(${Math.random() * 360}, 60%, 30%)`
  tryMeBtn.style.color = fullBody.style.backgroundColor
})