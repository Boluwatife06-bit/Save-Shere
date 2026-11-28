(function(){
var RE='savesphere01@gmail.com';
var $=function(i){return document.getElementById(i)};
$('th').addEventListener('click',function(){
  var r=document.documentElement,c=r.getAttribute('data-theme'),
  dark=c?c==='dark':!window.matchMedia('(prefers-color-scheme: light)').matches;
  r.setAttribute('data-theme',dark?'light':'dark');
});
$('cf').addEventListener('submit',function(e){
  e.preventDefault();
  var er=$('cerr'),n=$('cn').value.trim(),c=$('ce').value.trim(),m=$('cm').value.trim();
  er.style.color='#ff7b6b';
  if(!n||!c||m.length<10){er.textContent='Enter your name, a way to reach you and a short message.';return}
  var body='Name: '+n+'\nCompany: '+($('cc').value.trim()||'-')+'\nContact: '+c+'\nTopic: '+$('ct').value+'\n\n'+m;
  window.location.href='mailto:'+RE+'?subject='+encodeURIComponent('Save Sphere enquiry: '+$('ct').value)+'&body='+encodeURIComponent(body);
  er.style.color='var(--tl)';
  er.textContent='Your email app should open with the message ready to send. If it does not, email '+RE+'.';
});
})();
