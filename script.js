
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('.menu');
 const links=document.querySelector('.links');
 if(button&&links) button.addEventListener('click',()=>{links.classList.toggle('open');button.setAttribute('aria-expanded',links.classList.contains('open')?'true':'false')});
 const form=document.querySelector('#contact-form');
 if(form) form.addEventListener('submit',e=>{
   e.preventDefault();
   const data=new FormData(form);
   const subject=encodeURIComponent('Website enquiry — '+(data.get('name')||'New enquiry'));
   const body=encodeURIComponent(
`Name: ${data.get('name')}
Business: ${data.get('business')}
Email: ${data.get('email')}
Phone: ${data.get('phone')}
Service: ${data.get('service')}

Message:
${data.get('message')}`);
   window.location.href=`mailto:tyla@thestationoffice.com.au?subject=${subject}&body=${body}`;
 });
});
