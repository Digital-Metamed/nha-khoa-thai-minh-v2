(()=>{
 const form=document.getElementById('contact-form');if(!form)return;
 const success=document.getElementById('contact-success');
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const name=form.elements.name,phone=form.elements.phone,message=form.elements.message;
  if(!name.value.trim()){name.setCustomValidity('Vui lòng nhập họ và tên.');name.reportValidity();return}
  name.setCustomValidity('');
  if(!/^(?:\+84|0)[0-9]{9}$/.test(phone.value.replace(/[\s.-]/g,''))){phone.setCustomValidity('Vui lòng nhập số điện thoại hợp lệ.');phone.reportValidity();return}
  phone.setCustomValidity('');
  if(!form.elements.email.checkValidity()){form.elements.email.reportValidity();return}
  if(!message.value.trim()){message.setCustomValidity('Vui lòng nhập nội dung liên hệ.');message.reportValidity();return}
  message.setCustomValidity('');
  form.hidden=true;success.hidden=false;success.scrollIntoView({behavior:'smooth',block:'center'});
 });
 form.querySelectorAll('input,textarea').forEach(field=>{field.addEventListener('input',()=>field.setCustomValidity(''))});
 document.getElementById('contact-again').addEventListener('click',()=>{form.reset();success.hidden=true;form.hidden=false;form.elements.name.focus()});
})();
