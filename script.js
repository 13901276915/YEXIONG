// 移动端菜单交互
const menuToggle = document.getElementById('menu-toggle');
const navMobile = document.createElement('div');
navMobile.className = 'nav-mobile';
navMobile.innerHTML = `
    <ul>
        <li><a href="index.html">首页</a></li>
        <li><a href="majors.html">招生专业</a></li>
        <li><a href="admission.html">招生简章</a></li>
        <li><a href="campus.html">校园环境</a></li>
        <li><a href="contact.html">联系我们</a></li>
    </ul>
`;
document.body.appendChild(navMobile);

menuToggle.addEventListener('click', function() {
    navMobile.classList.toggle('show');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 高亮当前页面导航
const currentPath = window.location.pathname;
const navLinks = document.querySelectorAll('nav ul li a, .nav-mobile ul li a');

navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (linkPath === currentPath || (linkPath.endsWith('/') && currentPath === linkPath.slice(0, -1))) {
        link.classList.add('active');
    }
});