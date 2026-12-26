import {catalogueRequest,models,modelNames} from './catalogue.mjs'
import widths from './widths.mjs'
import {projectInfo,serviceInfo} from './text.mjs'

const paths=['','solutions','urban-adus','multifamily','hospitality','communities','coastal-resilient','institutional','technologies','livegreen-360','quality-compliance','sustainability-smart','developers-builders','resources','about','manufacturing-partners','contact','site-access','sitemap','adu-catalogue']
const imgInfo={city:['Contemporary apartments along a tree-lined street','林荫街道边的公寓楼'],terrace:['Row of contemporary homes','现代联排住宅街景']}
function page(path,zh,low,explicitMode,selected,online){
 const l=(e,c)=>zh?c:e
 const root=zh?'/zh/':'/'
 const label=Object.fromEntries(paths.map((k,i)=>[k,l(['Home','Projects','ADU programs','Multifamily housing','Hotels & resorts','Homes & communities','Coastal & remote sites','Education, health & industry','Building systems','How we work','Quality & inspections','Energy & resilience','Builders, contractors & developers','Resources','About','Industry partners','Start a project','Site access guide','Site map','Request an ADU catalogue'][i],['首页','项目类型','ADU 建造方案','多户住宅','酒店与度假村','独栋住宅与社区','滨海与偏远地区','教育、医疗与工业建筑','建造体系','交付流程','质量与检验','节能与环境适应性','建造商、承包商与开发商','资料中心','关于我们','行业合作','提交项目','场地通行指南','网站地图','索取 ADU 目录'][i])]))
 const pic=(n,alt,mode='card')=>{
  const name=n.split(' ')[zh?1:0]||n.split(' ')[0],w=widths[name]
  if(!w)throw new Error('Missing image '+name)
  const sizes=mode==='hero'?'100vw':(mode==='card'||mode==='program')?'(max-width:670px) 95vw, (max-width:980px) 45vw, 390px':'(max-width:860px) 94vw, 565px'
  const ws=mode==='hero'?(low?[480]:[480,880,w]):low?[440]:[440,w]
  const cap=mode==='hero'&&!low?'<source media="(max-width: 670px)" srcset="/media/'+name+'-480.webp 480w, /media/'+name+'-880.webp 880w" sizes="100vw">':''
  return '<picture>'+cap+'<img width="'+w+'" height="'+Math.round(w*.6667)+'" src="/media/'+name+'-'+ws[0]+'.webp" srcset="'+ws.map(x=>'/media/'+name+'-'+x+'.webp '+x+'w').join(', ')+'" sizes="'+sizes+'" alt="'+alt+'" '+(mode==='hero'?'fetchpriority="high"':(mode==='cover'||mode==='program')?'loading="eager"':'loading="lazy"')+' decoding="async"></picture>'
 }
 const a=(k,t,cls='')=>'<a class="'+cls+'" href="'+root+k+'" '+(k===path?'aria-current="page"':'')+'>'+(t||label[k])+'</a>'
 const btn=(k,t,cls='')=>a(k,t,'btn '+cls)
 const link=(k,t)=>a(k,t,'link')
 const logo='<a class="logo" aria-label="LiveGreen International" href="'+root+'"><img width="49" height="47" src="/media/leaf.webp" alt=""><span>LiveGreen<sup>™</sup><small>INTERNATIONAL</small></span></a>'
 const nav=['solutions','technologies','livegreen-360','resources','about']
 const lowSwitch='<a class="data-mode" href="?lite='+(low?'0':'1')+'">'+(low?l('Use standard images','使用标准图片'):l('Use less data','开启省流量模式'))+'</a>'
 const head='<a href="#main" class="skip">'+l('Skip to content','跳至正文')+'</a><header><div class="wrap bar">'+logo+'<nav id="nav" aria-label="'+l('Main menu','主菜单')+'">'+nav.map(k=>a(k)).join('')+a('contact',null,'mobile')+lowSwitch.replace('data-mode','data-mode mobile')+'</nav><div class="tools"><a class="lang" href="'+(zh?'/':'/zh/')+path+'" lang="'+(zh?'en':'zh-Hans')+'" hreflang="'+(zh?'en':'zh-Hans')+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 9h18M3 15h18"/></svg>'+l('中文','EN')+'</a>'+btn('contact',label.contact,'topbtn')+'<button id="toggle" type="button" aria-label="'+l('Menu','菜单')+'" aria-controls="nav" aria-expanded="false"><span></span><span></span></button></div></div></header>'
 const foot='<footer><div class="wrap"><div class="footgrid"><div>'+logo+'<p>'+l('Construction and development solutions','建筑与开发综合解决方案')+'</p><a href="mailto:info@livegreeninternational.com">info@livegreeninternational.com</a></div>'+[[1,2,3,4,5,6,7],[8,9,10,11,12,17],[14,13,19,16,18,15]].map(links=>'<div>'+links.map(i=>a(paths[i])).join('')+'</div>').join('')+'</div><div class="fine"><span>© 2026 LiveGreen International</span>'+lowSwitch+'<span>'+l('Taipei · Foochow · Shanghai · Boston · Los Angeles · Vancouver','台北 · 福州 · 上海 · 波士顿 · 洛杉矶 · 温哥华')+'</span></div></div></footer>'
 const eye=s=>'<div class="eyebrow">'+s+'</div>'
 const intro=(k,h,p)=>'<section class="intro wrap">'+eye(k)+'<h1>'+h+'</h1><p class="lead">'+p+'</p></section>'
 const section=(h,inside,ey='',bg='')=>'<section class="block '+bg+'"><div class="wrap">'+(ey?eye(ey):'')+(h?'<h2>'+h+'</h2>':'')+inside+'</div></section>'
 const rows=data=>'<div class="rows">'+data.map(([h,p])=>'<div><h3>'+h+'</h3><p>'+p+'</p></div>').join('')+'</div>'
 const also=arr=>'<div class="related">'+arr.map(k=>link(k)).join('')+'</div>'
 const actions=(contact,other)=>'<div class="actions">'+btn(contact||'contact',l('Request a project review','申请项目评估'))+(other?link(other):'')+'</div>'
 const close=(type='',title=l('What are you planning to build?','您计划建造什么？'))=>'<section class="close"><div class="wrap"><div>'+eye(l('Project review','项目评估'))+'<h2>'+title+'</h2><p>'+l('Share the location, size and the decision you need help making.','请告诉我们项目地点、规模及您需要协助解决的问题。')+'</p></div>'+btn('contact'+(type?'?project='+type:''),l('Request a project review','申请项目评估'),'lime')+'</div></section>'
 const split=(k,h,p,visual,after='',bg='',reverse=false)=>'<section class="block '+bg+'"><div class="wrap split '+(reverse?'reverse':'')+'"><div>'+eye(k)+'<h2>'+h+'</h2><p class="lead">'+p+'</p>'+after+'</div><div class="visual">'+visual+'</div></div></section>'
 const data=projectInfo(l),services=serviceInfo(l)
 const image=(key,alt,cap='',early=false)=>'<figure>'+pic(key,alt,early?'cover':'full')+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'
 const mainProjects=paths.slice(2,8)
 const projects=()=>'<div class="tiles">'+mainProjects.map(k=>{const d=data[k];return a(k,'<div class="photo">'+pic(d.thumb,d.alt)+'</div><h3>'+label[k]+'</h3><p>'+d.blurb+'</p>','tile')}).join('')+'</div>'
 const methodData=[
  [l('Complete 3D modules','整体三维模块'),l('Rooms arrive as finished, three-dimensional units. A container-type steel module travels with its frame, walls, floor and ceiling together.','房间在工厂内制作完成。箱式钢结构模块的框架、墙体、楼板和顶板作为一个整体运输。'),l('Check the shipping route, lift weight and crane position before setting the module size.','先核查运输线路、吊装重量和吊车站位，再确定模块尺寸。'),'steel-frame-module'],
  [l('Panelized construction','预制板件'),l('Factory-made wall, floor and roof panels ship flat. The local crew assembles them and finishes the agreed work on site.','墙板、楼板和屋面板在工厂预制后平放运输，由当地施工团队组装，并完成约定的现场工程。'),l('Compare panel dimensions with site access, available crews and time needed to close the building.','结合通道、施工人员和建筑封闭所需时间确定板件尺寸。'),'panels'],
  [l('Panels with finished pods','板件与成品厨卫舱'),l('Flat panels travel with fully finished bathroom or kitchen pods, or both. The local team connects utilities and completes the joints.','预制板件搭配在工厂装修完成的整体卫生间、整体厨房或两者组合。现场团队负责水电接驳与接缝处理。'),l('Confirm service locations, pod clearances and access for testing before production.','生产前核对管线位置、舱体净空及检修空间。'),'hybrid']
 ]
 const methods=()=>'<div class="methods">'+methodData.map(([title,info,check,file])=>'<article><img class="diagram" loading="lazy" width="460" height="345" src="/media/'+file+'.svg" alt="'+title+'"><h3>'+title+'</h3><p>'+info+'</p><p class="check">'+check+'</p></article>').join('')+'</div>'
 const pdf=(url,text)=>'<a class="download" href="/guides/'+url+'.pdf" target="_blank" rel="noopener">'+text+' <span>PDF</span></a>'
 const guide=(kind)=>pdf(kind+(zh?'-zh':''),kind==='adu-site-checklist'?l('ADU site checklist','附属住宅场地清单'):l('Installed cost worksheet','落地成本比较表'))
 const material=l('Steel framing, lightweight concrete and wood lumber are structural choices. Each project also needs a delivery method that fits the route, the site and the work your local team will undertake.','钢结构、轻质混凝土和木结构是三种结构选择。运输线路、场地和当地团队的施工范围将影响交付方式。')
 const costRows=[[l('Factory price','工厂报价'),l('Compare the same module count, enclosed area and finish schedule. Identify fixtures and equipment by line item.','统一模块数量、建筑面积和装修标准，逐项列明设备与配件。')],[l('Design and inspections','设计与检验'),l('Identify who provides drawings, reviews, factory inspections, testing and local approval support.','明确图纸、审查、驻厂检验、测试和报批配合的责任方。')],[l('Delivery and lifting','运输与吊装'),l('Separate packing, freight, insurance, customs, local haulage, storage, crane time and setting.','分列包装、运费、保险、通关、本地运输、仓储、吊车和安装费用。')],[l('Site completion','现场完工'),l('Include foundations, utilities, connections, common areas, testing and turnover. Flag each unpriced item before comparing totals.','列明基础、管线、连接、公共区域、测试和交付费用。对比总价前标注一切未报价项目。')]]
 let html='',description='',title=label[path]||'404'
 if(path===''){
  title=l('Modular construction & development','模块化建筑与开发')
  description=l('LiveGreen coordinates design, manufacturing, inspections, delivery and local installation for builders, contractors and developers.','我们协助建造商、承包商与开发商统筹设计、生产、检验、运输和现场安装。')
  html='<section class="hero">'+pic('city terrace',imgInfo[zh?'terrace':'city'][zh?1:0],'hero')+'<div class="wrap herotext">'+eye(l('Construction & development','建筑与开发解决方案'))+'<h1>'+l('Modular construction, <br>from design to installation.','模块化建造，<br>从设计到现场安装。')+'</h1><p>'+l('We help builders, contractors and developers coordinate design, permitting, factory production, inspections, delivery and on-site installation.','我们为建造商、承包商和开发商提供一站式服务，与当地团队共同统筹设计、报批、工厂生产、检验、运输及现场安装。')+'</p><div class="actions">'+btn('contact',l('Request a project review','申请项目评估'),'lime')+btn('technologies',l('Compare building systems','比较建造体系'),'ghost')+'</div></div><div class="caption">'+l('Multifamily housing · Design concept','联排住宅 · 设计示意')+'</div></section>'
  html+='<section class="block wrap project-block" id="projects"><div class="headline"><div>'+eye(l('Projects','项目类型'))+'<h2>'+l('What are you building?','您要建造哪类建筑？')+'</h2></div>'+link('solutions',l('Explore all projects','浏览所有项目'))+'</div>'+projects()+'<p class="note">'+l('Images illustrate design possibilities and construction methods.','图片展示设计构想与建造工艺。')+'</p></section>'
  html+=section(l('What goes to the factory?','哪些工作适合在工厂完成？'),'<p class="lead">'+material+'</p><div class="compact">'+methodData.map(([t,p])=>'<div><h3>'+t+'</h3><p>'+p+'</p></div>').join('')+'</div>'+also(['technologies','site-access']),l('Building systems','建造体系'),'mist')
  html+=split(l('LiveGreen 360™','LiveGreen 360™'),l('Know what the price includes.','看清每一项报价。'),l('A factory quote covers only part of a project. We help you compare what arrives, what remains for the local crew and what each option costs to install.','工厂报价只是项目成本的一部分。我们协助核对交付内容、当地施工范围及各个方案的安装总成本。'),image('team delivery',l('The project team reviews plans and material samples','港口至现场的运输安排')),also(['livegreen-360','resources']),'',true)
  html+=close()
 }else if(path==='solutions'){
  html=intro(l('Projects','项目类型'),l('Start with your building.','从您的建筑需求开始。'),l('Choose a project type for the first decisions to make, the information to gather and a way to compare construction options.','按项目类型了解前期决策、资料准备及建造方式的比较。'))
  html+=section('', '<div class="menurows">'+mainProjects.map(k=>a(k,'<h3>'+label[k]+'</h3><p>'+data[k].blurb+'</p><span>'+l('View guide','查看指南')+'</span>')).join('')+'</div>','','tight')
  html+=section(l('Where are you starting?','您目前处于哪个阶段？'),rows([[l('I have a site','我已有地块'),l('Bring the city, access limits, desired use and approximate size. We can compare delivery routes before plans are fixed.','提供地点、场地限制、用途及规模，在平面方案确定前先比较运输方式。')],[l('I have plans','我已有设计方案'),l('Bring a typical floor or room layout. We can identify repeatable elements and factory-to-site connections.','提供标准层或房型平面图，分析可重复单元及现场接口。')],[l('I have a quote','我已有报价'),l('Check exclusions, shipping, installation and handover obligations against the proposed scope.','对照预定范围核实除外事项、运输、安装及交付责任。')]])+also(['developers-builders','resources']),l('Planning','项目策划'),'mist')+close()
 }else if(path==='urban-adus'){
  title=l('ADU programs for builders, contractors and developers','面向建造商、承包商与开发商的 ADU 方案')
  description=l('Compare three ADU collections, request catalogues and plan what to manufacture, ship and install across your projects.','比较三个 ADU 系列，索取目录，规划批量生产、运输与现场安装。')
  html='<section class="wrap program-head">'+eye(l('Accessory dwelling units','附属住宅（ADU）'))+'<h1>'+l('ADU programs for construction teams','面向工程团队的 ADU 建造方案')+'</h1>'+
   '<p class="lead">'+l('Builders, contractors and developers can adapt a LiveGreen collection or bring their own plans. We coordinate factory production and delivery while your team manages the client relationship and local construction.','建造商、承包商和开发商可选用 LiveGreen 的系列户型，也可提供自有图纸。我们统筹工厂生产与交付，您的团队负责客户关系及当地施工。')+'</p></section>'
  html+=section('','<div class="tiles models">'+models(l).map(({name,pic:asset,spec,layout,roof,slug})=>{
   const cta=l('Request full catalogue','索取完整目录')
   return '<a class="tile model" href="'+root+'adu-catalogue?model='+slug+'" aria-label="'+cta+' · '+name+'">'+
    '<div class="photo">'+pic(asset,name+' · '+layout+' · '+roof,'program')+'</div><h2>'+name+'</h2><strong>'+spec+'</strong>'+
    '<p>'+layout+'<br>'+roof+'</p><span class="btn">'+cta+'</span></a>'
  }).join('')+'</div><div class="model-note"><p class="note">'+l('Design concepts shown. Layouts and solar roof specifications are confirmed for each project.','效果图展示设计方案，具体布局及光伏屋面规格按项目确认。')+'</p>'+link('adu-catalogue',l('Request all three catalogues','索取全部三个系列目录'))+'</div>','','tight program-list')
  html+=split(l('Your scope of work','明确工程分工'),l('What should arrive ready to install?','哪些部分适合在工厂完成？'),l('For a site with crane access, we can assess complete 3D modules. For tighter sites, compare flat panels with panels plus finished kitchen or bathroom pods. We identify the work that remains for your crews and compare installed costs.','现场具备吊装条件时，可评估整体三维模块。空间受限时，可比较预制板件与板件搭配成品厨卫舱的方案。我们协助明确当地施工范围并比较落地成本。'),image('kitchen bathroom',l('Factory-fitted kitchen design','浴室与可选洗衣设备效果图')),also(['technologies','site-access','developers-builders']),'mist')
  html+=section(l('From a pilot unit to repeat orders','从首套样板到批量交付'),rows([
   [l('Builders','建造商'),l('Select a base layout and the finishes you want to offer clients. Agree on the standard package, the options and how changes will be priced.','确定基础户型和可供客户选择的饰面，明确标准配置、选配项目与变更计价方式。')],
   [l('Contractors','承包商'),l('Check truck access, lifting space, foundations and utility connections. Agree who supplies, installs and tests each item before quoting the site work.','核对车辆进场、吊装空间、基础和管线接口。在现场工程报价前明确供货、安装和测试分工。')],
   [l('Developers','开发商'),l('Share the number of sites, unit mix and release schedule. Compare the first installation with later batches, including freight, staging and local labor.','提供地块数量、户型组合及分期计划。分别测算首套和后续批次的运输、堆放和当地人工费用。')]])+guide('adu-site-checklist'))+close(path,l('Discuss your ADU program','洽谈 ADU 项目'))
 }else if(path==='adu-catalogue'){
  description=l('Request full ADU catalogues by email for your building company or development team.','为您的建筑或开发团队索取完整 ADU 系列目录。')
  html=catalogueRequest(l,root,selected)
 }else if(mainProjects.includes(path)){
  const d=data[path]
  html+=split(l('Projects','项目类型'),d.heading,d.intro,image(d.pic,d.picAlt,l('Illustrative project reference','项目示意'),true),actions('contact?project='+path,'technologies'),'first').replace('<h2>','<h1>').replace('</h2>','</h1>')
  html+=section(d.question,rows(d.rows),label[path],'mist')
  if(path==='multifamily'){
   const field=(name,title,value)=>'<label>'+title+'<input id="'+name+'" inputmode="numeric" type="number" min="1" max="9999" step="1" value="'+value+'" required></label>'
   const example='<div class="count"><h3>'+l('How many modules?','需要多少个模块？')+'</h3><div class="fields">'+field('homes',l('Apartments','公寓套数'),12)+field('modules',l('Modules per apartment','每套模块数'),2)+'</div><output id="total" for="homes modules" aria-live="polite">'+l('24 modules','24 个模块')+'</output><p>'+l('Illustrative count for one apartment type. Add other layouts and shared areas separately.','仅估算一种户型，其他户型及公共区域需另计。')+'</p></div>'
   html+=split(l('Steel-frame construction','钢结构建造'),l('Count complete 3D units.','以完整箱式单元计算。'),l('In this container-type system, the steel frame, walls, floor and ceiling travel together. One apartment may use several modules. Use the same count to compare factory prices, shipping and lifting costs.','箱式钢结构模块的墙面、楼板与顶板随钢框架整体运输。一套公寓可由多个完整单元组成。按同一数量对比工厂报价、运费和吊装费。'),example,also(['technologies']))

  }
  if(['multifamily','hospitality'].includes(path))html+=section(l('Compare installed costs','比较落地总成本'),rows(costRows)+guide('installed-cost-guide'),l('Pricing scope','报价范围'),'')
  html+=close(path)
 }else if(path==='technologies'){
  html+=intro(l('Building systems','建造体系'),l('Three ways to deliver a building.','三种交付方式。'),material)
  html+=section('',methods(),'','tight')+section(l('Choosing the structure','结构材料选择'),rows([[l('Steel framing','钢结构'),l('For repeating rooms or stacked units, coordinate spans, bracing, connections, corrosion protection and tested fire assemblies.','重复房型或叠置单元需统筹跨度、支撑、节点、防腐与防火构造验证。')],[l('Lightweight concrete','轻质混凝土'),l('Compare unit weight, lifting capacity and transport limits. Verify the proposed mix, reinforcement and exposure requirements with the engineer.','比较构件重量、起重能力和运输限制，由工程师核实配合比、配筋和环境要求。')],[l('Wood lumber','木结构（规格木材）'),l('For a timber-framed building, check available grades, moisture protection, fire details and local framing practices.','木结构建筑需核实木材等级、防潮措施、防火节点及当地施工惯例。')]])+also(['quality-compliance','sustainability-smart','site-access']),l('Materials','材料'),'mist')+close()
 }else if(path==='resources'){
  html=intro(label[path],l('Practical guides for your project.','实用项目资料。'),l('Use these worksheets for site walks and bid comparisons. Save a copy before entering details, or print one for your crew.','供项目团队现场勘察及报价比较使用。填写前请保存副本，或打印后在勘察现场时使用。'))
  html+=section('', '<div class="papers">'+[['adu-site-checklist',l('Can we reach the lot?','能否进入场地？'),l('Record access widths, obstructions, utilities, site conditions and the next checks.','记录通道宽度、障碍、管线、场地条件与待核查事项。')],['installed-cost-guide',l('Which quote covers more?','两份报价包含什么？'),l('Compare two proposals side by side, from the factory package to local completion.','对照两份方案，从工厂供货到现场完工逐项比较。')]].map(([id,h,p])=>'<article>'+eye(l('Fillable worksheet','可填写工作表'))+'<h2>'+h+'</h2><p>'+p+'</p>'+guide(id)+'</article>').join('')+'</div>','','tight')
  html+=section(l('ADU catalogues and technical guides','ADU 产品目录与技术指南'),'<p class="lead">'+l('Request full catalogues for Haven 450, Coastal Cape 650 or California 800. Our team will send your selection by email.','选择 Haven 450、Coastal Cape 650 或 California 800 系列，由我们的团队以邮件发送完整目录。')+'</p><div class="actions">'+btn('adu-catalogue',l('Request full catalogue','索取完整目录'))+link('urban-adus',l('Compare ADU collections','比较 ADU 系列'))+'</div>'+also(['site-access','technologies','quality-compliance','sustainability-smart']),l('Reference library','资料库'),'mist')+close()
 }else if(services[path]){
  const d=services[path]
  if(d.pic)html+=split(d.kicker,d.heading,d.intro,image(d.pic,d.alt,l('Illustrative reference','示意图'),true),also(d.links),'first').replace('<h2>','<h1>').replace('</h2>','</h1>')
  else html+=intro(d.kicker,d.heading,d.intro)
  html+=section(d.question,rows(d.rows)+(d.guide?guide(d.guide):'')+(!d.pic?also(d.links):''),'',d.pic?'mist':'tight')
  if(path==='developers-builders')html+=section(l('Read two quotes on the same basis','以统一口径比较两份报价'),rows(costRows)+guide('installed-cost-guide'),'','mist')
  if(path==='manufacturing-partners')html+=inquiry(true,l,eye,label,mainProjects,root)
  else html+=close()
 }else if(path==='contact'){
  html+=inquiry(false,l,eye,label,mainProjects,root)
 }else if(path==='sitemap'){
  html=intro('LiveGreen International',label[path],l('Explore project types, services and technical resources.','查看项目类型、服务和技术资料。'))+section('','<div class="directory">'+paths.map(k=>link(k)).join('')+'</div>','','tight')
 }else html=intro('404',l('We couldn’t find this page.','找不到此页面。'),l('Open the site map to find the guide you need.','请浏览网站地图。'))+section('',also(['','sitemap','contact']),'','tight')
 const desc=description||data[path]?.intro||services[path]?.intro||l('Explore '+title.toLowerCase()+' with LiveGreen International. Compare delivery options and discuss your project.','了解 LiveGreen International 的'+title+'，比较交付方案并与我们讨论项目。')
 const safe=paths.includes(path)?path:''
 const meta='<title>'+(title||'404')+' | LiveGreen International</title><meta name="description" content="'+desc+'"><meta name="theme-color" content="#103e33"><meta property="og:title" content="'+(title||'LiveGreen International')+' | LiveGreen International"><meta property="og:description" content="'+desc+'"><link rel="alternate" hreflang="en" href="/'+safe+'"><link rel="alternate" hreflang="zh-Hans" href="/zh/'+safe+'">'
 if(!online && html.includes('<form ')){
  const tip=l('Your email app will open with your details filled in. Review the message and press Send to reach LiveGreen.','系统将根据所填资料打开您的邮件应用。请核对内容并点击发送，邮件才会送达 LiveGreen。')
  html=html.replace('<form ','<form data-email-mode="draft" ')
    .replace('<p class="note" data-fallback>', '<p class="note">'+tip+'</p><p class="note" data-fallback>')
    .replace(/(<button type="submit" class="btn" disabled>)[^<]+/,(_,start)=>start+l('Prepare email','准备邮件'))
 }
 const document='<!doctype html><html lang="'+(zh?'zh-Hans':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+meta+'<link rel="icon" href="/media/leaf.webp"><link rel="stylesheet" href="/livegreen.css?v=3"><script defer src="/livegreen.js?v=4"></script></head><body>'+head+'<main id="main">'+html+'</main>'+foot+'</body></html>'
 if(!explicitMode&&!low)return document
 return document.replace(/<a ([^>]*?)href="(\/[^"]*)"/g, (match,attrs,href)=>{
  if(href.startsWith('/guides/')||attrs.includes('class="lang"'))return match
  const [dest,fragment]=href.split('#')
  return '<a '+attrs+'href="'+dest+(dest.includes('?')?'&amp;':'?')+'lite='+(low?'1':'0')+(fragment?'#'+fragment:'')+'"'
 })
}
function inquiry(partner,l,eye,labels,projects,root){
 const title=partner?l('Introduce your company','介绍您的企业'):l('Request a project review','申请项目评估')
 const type=partner?'partner':'project'
 const field=(name,label,required=false,cap=160)=>'<label>'+label+(required?' *':'')+'<input name="'+name+'" type="'+(name==='email'?'email':'text')+'" maxlength="'+cap+'" '+(required?'required':'')+'></label>'
 const choices=partner?['Manufacturing / 制造','Design & engineering / 设计与工程','Materials & components / 材料及部件','Logistics / 物流','Site installation / 现场安装','Other / 其他'].map((v,i)=>['capability-'+i,l(...v.split(' / '))]):[...projects.map(k=>[k,labels[k]]),['other',l('Other / exploring options','其他或尚未确定')]]
 return '<section id="'+(partner?'partner-application':'project-fit')+'" class="wrap block inquiry"><div>'+eye(l('Get in touch','联系我们'))+(partner?'<h2>'+title+'</h2>':'<h1>'+title+'</h1>')+'<p class="lead">'+(partner?l('Share a capability and a project example. We will use your details to assess potential collaboration.','请介绍一项优势及相关案例。我们将据此评估合作机会。'):l('Tell us what your company is building and what you need to price or coordinate. Include the project location, the unit mix and your preferred delivery schedule.','请介绍贵公司的项目及需要报价或协调的内容，并提供项目所在地、户型组合和预期交付时间。'))+'</p><a class="link" href="mailto:info@livegreeninternational.com">info@livegreeninternational.com</a><p><a class="link" href="'+root+(partner?'contact':'adu-catalogue')+'">'+(partner?l('I have a building project','我有建设项目'):l('Request an ADU catalogue','索取 ADU 目录'))+'</a></p></div>'+
 '<form data-type="'+type+'" method="post" action="/api/inquiry"><div class="fields">'+field('name',l('Name','姓名'),true,100)+field('email',l('Work email','工作邮箱'),true,240)+field('organisation',l('Company','公司'),true)+field('location',partner?l('Service area','服务范围'):l('Project city or region','项目城市或地区'),true)+
 '<label class="wide">'+(partner?l('Main capability','主要业务'):l('Project type','项目类型'))+' *<select name="category" required><option value="">'+l('Please select','请选择')+'</option>'+choices.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label><div class="wide" id="extra">'+field('details',partner?l('Capacity, qualifications or relevant experience','产能、资质或相关经验'):l('Size, number of units or target schedule','面积、套数或目标交付时间'),false,650)+'</div><label class="wide">'+(partner?l('How could we work together?','您希望如何合作？'):l('What should we help you resolve?','您希望我们协助解决什么问题？'))+' *<textarea required name="message" rows="4" maxlength="2500"></textarea></label></div><input name="website" class="trap" tabindex="-1" aria-hidden="true" autocomplete="off"><p class="note">'+l('* Required. We use these details to respond to your inquiry. Please leave out confidential drawings, prices and personal financial information.','* 为必填项。我们使用这些信息回复咨询。请勿提交机密图纸、报价及个人财务资料。')+'</p><p class="note" data-fallback>'+l('If the form is slow to load, email us at ','如果表单加载较慢，请直接发邮件至 ')+'<a href="mailto:info@livegreeninternational.com">info@livegreeninternational.com</a></p><button type="submit" class="btn" disabled>'+(partner?l('Submit partner inquiry','提交合作咨询'):l('Submit project inquiry','提交项目咨询'))+'</button><div role="status" aria-live="polite"></div></form></section>'
}
export function site(request,online=false){
 const url=new URL(request.url)
 let slug=url.pathname.replace(/^\/+|\/+$/g,'').replace(/\.html$/i,'').replace(/(^|\/)index$/,'')
 const zh=slug==='zh'||slug.startsWith('zh/');if(zh)slug=slug.slice(3)
 const aliases={'projects':'solutions','adu':'urban-adus','adus':'urban-adus','systems':'technologies','partners':'manufacturing-partners','how-we-work':'livegreen-360','quality':'quality-compliance','sustainability':'sustainability-smart'}
 if(Object.hasOwn(aliases,slug))slug=aliases[slug]
 if(slug==='robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+url.origin+'/sitemap.xml\n')
 if(slug==='sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/zh/'].flatMap(base=>paths.map(k=>'<url><loc>'+url.origin+base+k+'</loc></url>')).join('')+'</urlset>',{headers:{'content-type':'application/xml'}})
 if(['guides/haven-450.pdf','guides/coastal-cape-650.pdf','guides/california-800.pdf'].includes(slug)){
  return new Response(null,{status:302,headers:{Location:(zh?'/zh':'')+'/adu-catalogue?model='+slug.slice(7,-4)}})
 }
 const selected=Object.hasOwn(modelNames,url.searchParams.get('model'))?url.searchParams.get('model'):null
 if(slug==='contact'&&selected&&url.searchParams.get('project')==='urban-adus')slug='adu-catalogue'
 const found=paths.includes(slug)
 const mode=url.searchParams.get('lite')
 const reduced=request.headers.get('Save-Data')==='on'||['slow-2g','2g','3g'].includes(request.headers.get('ECT'))
 const low=mode==='1'||(mode!=='0'&&reduced)
 return new Response(page(found?slug:'missing',zh,low,mode==='0'||mode==='1',selected,online),{status:found?200:404,headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Vary':'Save-Data, ECT','Cache-Control':'private, max-age=0, must-revalidate'}})
}
