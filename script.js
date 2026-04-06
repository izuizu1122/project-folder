// シンプルなハンバーガーメニュー制御とフォーム送信時のサンプル処理

document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  navToggle.addEventListener('click', function(){
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', !expanded);
    if(!expanded){
      nav.classList.add('show');
      nav.setAttribute('aria-hidden', 'false');
    } else {
      nav.classList.remove('show');
      nav.setAttribute('aria-hidden', 'true');
    }
  });

  // メニュー内リンクをクリックしたらモバイルメニューを閉じる
  nav.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=> {
      nav.classList.remove('show');
      navToggle.setAttribute('aria-expanded','false');
      nav.setAttribute('aria-hidden','true');
    });
  });

  // フォーム送信のハンドリング（実運用では action を設定してください）
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    // デモ用の擬似送信（ローカルでは送信されません）
    alert('フォーム送信（デモ）：実際に送るには Formspree 等の送信先を設定してください。');
    form.reset();
  });
});