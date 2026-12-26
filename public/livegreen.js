(()=>{
const $=q=>document.querySelector(q),cn=document.documentElement.lang.startsWith('zh'),l=(a,b)=>cn?b:a
const menu=$('#toggle'),head=$('header')
function toggle(open){menu.setAttribute('aria-expanded',String(open));head.classList.toggle('open',open)}
menu.onclick=()=>toggle(!head.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!head.contains(e.target))toggle(false)})
const lang=$('.lang')
lang.href+=location.search+location.hash
if(location.hash==='#partner-application'&&$('#project-fit')){location.replace((cn?'/zh':'')+'/manufacturing-partners#partner-application');return}
for(const a of document.querySelectorAll('.data-mode')){
 const next=new URL(location.href)
 next.searchParams.set('lite', new URL(a.href).searchParams.get('lite'))
 a.href=next.href
}
const homes=$('#homes'),modules=$('#modules'),total=$('#total')
if(homes&&modules&&total){
 const calculate=()=>{
  const count=homes.valueAsNumber*modules.valueAsNumber
  total.textContent=homes.validity.valid&&modules.validity.valid?count.toLocaleString(cn?'zh-CN':'en-US')+l(count===1?' module':' modules',' 个模块'):l('Enter whole numbers from 1 to 9,999.','请输入 1 至 9,999 的整数。')
 }
 homes.oninput=modules.oninput=calculate
 calculate()
}
const form=$('form');if(!form)return
const params=new URLSearchParams(location.search),partner=form.dataset.type==='partner',catalogue=form.dataset.type==='catalogue'
const sel=form.elements.category,details=form.elements.details
if(!catalogue&&!partner){
 const detailText=details.parentNode.firstChild
 const cases={'urban-adus':l('Unit mix, number of sites or annual volume','户型组合、场地数量或年需求量'),'multifamily':l('Apartments, floors, project stage or schedule','套数、层数、项目阶段或进度'),'hospitality':l('Room count, room types or planned opening','客房数、房型或开业时间')}
 function change(){detailText.textContent=cases[sel.value]||l('Size, number of units or target schedule','面积、套数或目标交付时间')}
 sel.value=params.get('project')||'';sel.onchange=change;change()
}
const checkboxes=Array.from(form.querySelectorAll('[name=collections]'))
if(catalogue)for(const option of checkboxes)option.onchange=()=>{
 const status=form.querySelector('[role=status]')
 if(checkboxes.some(box=>box.checked))status.textContent=''
}
function emailDraft(data,status){
 const destination='info@livegreeninternational.com'
 const subject=catalogue?'LiveGreen | ADU catalogue request':partner?'LiveGreen | Partner inquiry':'LiveGreen | Project inquiry'
 const content=[subject,'','Company: '+data.organisation,'Name: '+data.name,'Work email: '+data.email,'Location: '+data.location,'Request: '+data.category,'Details: '+data.details,'Notes: '+data.message].join('\n')
 const mail='mailto:'+destination+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(content)
 const explain=document.createElement('p')
 explain.textContent=l('Send the email to complete your request. You can also copy the details below and email them to ','请发送邮件以完成申请。您也可复制以下内容并发送至 ')+destination+'.'
 const box=document.createElement('textarea')
 box.value=content;box.readOnly=true;box.rows=8;box.style.width='100%';box.setAttribute('aria-label',l('Inquiry details','咨询详情'))
 const link=document.createElement('a')
 link.href=mail;link.textContent=l('Open email app','打开邮件应用');link.className='link'
 status.replaceChildren(explain,box,link)
 if(mail.length<1900)location.href=mail
 else{box.focus();box.select()}
}
form.addEventListener('submit',async e=>{
 e.preventDefault()
 const button=form.querySelector('button'),status=form.querySelector('[role=status]')
 if(button.disabled)return
 const fields=new FormData(form),data=Object.fromEntries(fields)
 data.type=form.dataset.type;data.language=cn?'zh':'en'
 if(catalogue){
   data.collections=fields.getAll('collections')
   if(!data.collections.length){
    status.textContent=l('Choose at least one collection.','请至少选择一个系列。')
    checkboxes[0].focus()
    return
   }
   data.category=checkboxes.filter(i=>i.checked).map(i=>i.closest('label').querySelector('strong').textContent).join(', ')
   data.details=[form.elements.role.selectedOptions[0].textContent,data.volume].filter(Boolean).join(' · ')
 }else data.category=sel.selectedOptions[0].textContent
 if(form.dataset.emailMode==='draft'){emailDraft(data,status);return}
 button.disabled=true;status.textContent=l('Submitting…','正在提交…')
 try{
 const res=await fetch('/api/inquiry',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)})
 const answer=await res.json()
 if(!res.ok||!answer.reference)throw Error('receipt')
 const heading=catalogue?l('Catalogue request submitted','已提交目录申请'):l('Inquiry submitted','已提交咨询')
 const receipt=[heading,answer.reference,data.name,data.email,data.organisation,data.location,data.category,data.details,data.message].join('\n')
 form.replaceChildren()
 const h=document.createElement('h2');h.textContent=heading
 const p=document.createElement('p');p.textContent=catalogue?
   l('Our team will email you the full catalogues you selected.','我们将通过邮件发送您选择的完整目录。')+' '+data.category+' · '+answer.reference:
   l('Your reference is ','您的参考编号为 ')+answer.reference+l('. Save a copy for your records.','。请保存一份副本。')
 const a=document.createElement('a');a.textContent=catalogue?l('Save my request','保存申请副本'):l('Save my inquiry','保存咨询副本');a.href=URL.createObjectURL(new Blob([receipt],{type:'text/plain;charset=utf-8'}));a.download=answer.reference+'.txt';a.className='btn'
 form.append(h,p,a);h.tabIndex=-1;h.focus()
 }catch{status.textContent=l('We could not confirm receipt. Your entries are still here. Please retry or email info@livegreeninternational.com.','尚未确认收件，已保留填写内容。请重试或发邮件至 info@livegreeninternational.com。');button.disabled=false}
})
if(window.fetch&&window.FormData&&Object.fromEntries){
 form.querySelector('[data-fallback]')?.remove()
 form.querySelector('button[type=submit]').disabled=false
}
})()
