(function(){
'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches,header=$('.site-header'),io;
/* keep anchor offset equal to the sticky header height */
function setH(){document.documentElement.style.setProperty('--header-h',header.offsetHeight+'px')}
setH();window.addEventListener('resize',setH);if('ResizeObserver' in window)new ResizeObserver(setH).observe(header);
/* smooth scrolling for every in-page link */
function mark(h){try{history.replaceState(null,'',h)}catch(e){}}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
  var h=a.getAttribute('href'),b=reduce?'auto':'smooth';
  if(h==='#'||h==='#top'||h==='#home'){e.preventDefault();window.scrollTo({top:0,behavior:b});mark(h==='#'?location.pathname+location.search:h);return}
  var t=$(h);if(t){e.preventDefault();t.scrollIntoView({behavior:b,block:'start'});mark(h)}})});
/* active nav link follows the section in view */
var links=$$('.nav-list a'),secs=$$('main > section[id]'),tick=false;
function spy(){tick=false;var y=window.scrollY+header.offsetHeight+window.innerHeight*.35,cur=secs[0].id;
  secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=secs[secs.length-1].id;
  links.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(spy)}},{passive:true});spy();
/* reveal on scroll */
if('IntersectionObserver' in window&&!reduce){
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  [['.section-heading','up',0],['.about-image','left',0],['.about-content','right',0],['.service-card','up',.12],['.category-card','up',.15],['.project-card','up',.12],['.contact-info','left',0],['.contact-form-wrapper','right',0],['.footer-container','up',0]].forEach(function(p){
    $$(p[0]).forEach(function(el,i){var c='rv-'+p[1];el.classList.add('rv',c);el.style.setProperty('--d',((i%4)*p[2])+'s');io.observe(el);
      el.addEventListener('animationend',function f(ev){if(ev.target!==el)return;el.classList.remove('rv',c,'in');el.style.removeProperty('--d');el.removeEventListener('animationend',f)})})})}
/* skill bars */
var fills=$$('.progress-fill'),sk=$('.skills-section');
function fillBars(){fills.forEach(function(f){f.style.width=f.getAttribute('data-width')||'0%'})}
if(sk&&'IntersectionObserver' in window&&!reduce){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){fillBars();o.disconnect()}},{threshold:.25});o.observe(sk)}else fillBars();
/* contact form: inline validation, then opens a ready-to-send email (no backend needed) */
var form=$('.contact-form');
if(form){var st=document.createElement('p');st.className='form-status';st.setAttribute('role','status');st.setAttribute('aria-live','polite');form.appendChild(st);
  var fields=$$('input,textarea',form);fields.forEach(function(f){f.addEventListener('input',function(){f.classList.remove('invalid')})});
  form.addEventListener('submit',function(e){
    var ok=true;fields.forEach(function(f){var v=f.value.trim(),bad=!v||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));f.classList.toggle('invalid',bad);f.setAttribute('aria-invalid',bad);if(bad)ok=false});
    if(!ok){e.preventDefault();st.className='form-status error';st.textContent='Please complete every field with a valid email address.';$('.invalid',form).focus();return}
    var action=form.getAttribute('action');
    if(!action||action==='#'){e.preventDefault();
      var g=function(id){return $('#'+id,form).value.trim()},name=g('fullName');
      var text='Name: '+name+'\nEmail: '+g('email')+'\n\n'+g('message');
      window.location.href='mailto:nasrinpc0@gmail.com?subject='+encodeURIComponent(g('subject'))+'&body='+encodeURIComponent(text);
      st.className='form-status success';st.textContent='Thanks, '+name+'! Your email app should open with the message ready to send.';form.reset()}})}
})();
