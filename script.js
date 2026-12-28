// Point at (or tab to) a project and the section's screen shows it.
for (const section of document.querySelectorAll('section')) {
  const screen = section.querySelector('.screen');
  const picture = screen.querySelector('img');
  const projects = section.querySelectorAll('.project');

  const show = (project) => {
    if (project.classList.contains('on')) return;
    section.querySelector('.project.on').classList.remove('on');
    project.classList.add('on');
    const { href, host, pathname } = project.querySelector('.open');
    picture.src = project.dataset.img;
    screen.querySelector('.tv').href = href;
    screen.querySelector('.title').textContent = project.querySelector('.name').textContent;
    const button = screen.querySelector('.button');
    button.href = href;
    button.textContent = `Open ${host}${pathname.replace(/\/$/, '')}`;
  };

  for (const project of projects) {
    project.addEventListener('mouseenter', () => show(project));
    project.addEventListener('focusin', () => show(project));
  }

  // Fetch the other pictures once someone reaches the list, so swaps are instant.
  section.addEventListener('mouseenter', () => {
    if (!screen.offsetParent) return;
    for (const project of projects) new Image().src = project.dataset.img;
  }, { once: true });
}
