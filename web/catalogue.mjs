export const modelNames = {
  'haven-450':'Haven 450',
  'coastal-cape-650':'Coastal Cape 650',
  'california-800':'California 800'
}
export const roles={
  builder:['Builder','建造商'],
  contractor:['Contractor','承包商'],
  developer:['Developer','开发商'],
  design:['Architect or engineer','建筑师或工程师'],
  other:['Other project professional','其他项目专业人士']
}

export function models(l){
 return [
  ['haven-450','shingle shinglealt',l('450 sq ft · 1 bed · 1 bath','450 平方英尺 · 一室一卫'),l('Rectangular, long-side entry','长方形 · 长边入口'),l('Integrated solar shingles','一体化光伏瓦屋面')],
  ['coastal-cape-650','harbor harboralt',l('Approx. 634 sq ft · 2 beds · 2 baths','约 634 平方英尺 · 两室两卫'),l('Rectangular, long-side entry','长方形 · 长边入口'),l('Raised rooftop solar panels','传统屋面架空式光伏板')],
  ['california-800','slate slatealt',l('800 sq ft · 3 beds · 2 baths','800 平方英尺 · 三室两卫'),l('L-shaped courtyard','L 形庭院布局'),l('Integrated solar slate','一体化光伏石板瓦屋面')]
 ].map(([slug,pic,spec,layout,roof])=>({slug,pic,spec,layout,roof,name:modelNames[slug]}))
}

export function catalogueRequest(l,root,selected){
 const choices=models(l).map(({name,slug,layout,roof})=>
  '<label class="collection-choice"><input type="checkbox" name="collections" value="'+slug+'" '+(!selected||slug===selected?'checked':'')+'>'+
  '<span><strong>'+name+'</strong><small>'+layout+' · '+roof+'</small></span></label>'
 ).join('')
 const roleOptions=Object.entries(roles).map(([value,labels])=>'<option value="'+value+'">'+l(...labels)+'</option>').join('')
 const field=(name,title,auto,max=160)=>'<label>'+title+' *<input name="'+name+'" type="'+(name==='email'?'email':'text')+'" autocomplete="'+auto+'" maxlength="'+max+'" required></label>'
 return '<section class="wrap block inquiry catalogue">'+
  '<div><div class="eyebrow">'+l('ADU collections','ADU 系列资料')+'</div><h1>'+l('Request the full ADU catalogue','索取完整 ADU 产品目录')+'</h1>'+
  '<p class="lead">'+l('Choose one or more collections for your team. LiveGreen will email the full catalogues to your work address.','为您的团队选择所需系列。LiveGreen 团队将把完整目录发送至您的工作邮箱。')+'</p>'+
  '<p>'+l('Each catalogue presents layouts, finishes and construction details. For a project review, include your target volume and the work you want to keep on site.','目录涵盖户型、饰面与建造细节。如需项目评估，请注明预计数量和计划在当地施工的范围。')+'</p>'+
  '<a class="link" href="'+root+'urban-adus">'+l('Compare the three collections','对比三个系列')+'</a></div>'+
  '<form method="post" action="/api/inquiry" data-type="catalogue">'+
  '<fieldset class="catalogue-select"><legend>'+l('Which catalogues do you need?','您需要哪些系列的目录？')+'</legend>'+choices+'</fieldset>'+
  '<div class="fields">'+field('name',l('Name','姓名'),'name',100)+field('email',l('Work email','工作邮箱'),'email',240)+
  field('organisation',l('Company','公司'),'organization')+
  '<label>'+l('Your role','您的角色')+' *<select name="role" required><option value="">'+l('Select your role','请选择')+'</option>'+roleOptions+'</select></label>'+
  field('location',l('Market or region','业务地区'),'address-level1')+
  '<label>'+l('Expected units (optional)','预计套数（选填）')+'<input name="volume" maxlength="65"></label>'+
  '<label class="wide">'+l('Project notes (optional)','项目说明（选填）')+'<textarea name="message" rows="2" maxlength="1200"></textarea></label></div>'+
  '<input name="website" class="trap" tabindex="-1" aria-hidden="true" autocomplete="off">'+
  '<p class="note">'+l('* Required. We use your details to fulfil the request and discuss your project.','* 为必填项。我们使用所填资料发送目录及跟进项目。')+'</p>'+
  '<p class="note" data-fallback>'+l('If the form is slow to load, email us at ','如果表单加载较慢，请直接发邮件至 ')+'<a href="mailto:info@livegreeninternational.com">info@livegreeninternational.com</a></p><button type="submit" class="btn" disabled>'+l('Request full catalogue','索取完整目录')+'</button><div role="status" aria-live="polite"></div></form></section>'
}
