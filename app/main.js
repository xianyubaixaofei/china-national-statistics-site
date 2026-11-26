// 启动：渲染当前 hash 对应的页面，hash 变化时重新渲染。
window.addEventListener('hashchange', function () { window.Views.render(); });
document.addEventListener('DOMContentLoaded', function () { window.Views.render(); });
if (document.readyState !== 'loading') window.Views.render();
