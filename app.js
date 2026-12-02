(() => {
  const data = [
    {event_id:'evt_8f20a1',event_type:'purchase',channel:'web',event_date:'2026-11-28',amount:129.99,quality:'PASS'},
    {event_id:'evt_8f20a2',event_type:'product_view',channel:'mobile_app',event_date:'2026-11-28',amount:0,quality:'PASS'},
    {event_id:'evt_8f20a3',event_type:'add_to_cart',channel:'web',event_date:'2026-11-29',amount:0,quality:'PASS'},
    {event_id:'evt_8f20a4',event_type:'purchase',channel:'mobile_app',event_date:'2026-11-29',amount:84.5,quality:'PASS'},
    {event_id:'evt_8f20a5',event_type:'newsletter_signup',channel:'web',event_date:'2026-11-30',amount:0,quality:'PASS'},
    {event_id:'evt_8f20a6',event_type:'purchase',channel:'mobile_app',event_date:'2026-11-30',amount:216.0,quality:'PASS'},
    {event_id:'evt_8f20a7',event_type:'product_view',channel:'web',event_date:'2026-12-01',amount:0,quality:'PASS'},
    {event_id:'evt_8f20a8',event_type:'purchase',channel:'web',event_date:'2026-12-01',amount:57.25,quality:'PASS'}
  ];
  const chartSets = {
    7:[['Mon',52,34],['Tue',68,46],['Wed',61,53],['Thu',82,62],['Fri',72,48],['Sat',91,71],['Sun',77,58]],
    30:[['W1',64,48],['W2',79,58],['W3',72,66],['W4',94,73]]
  };
  const $ = (selector) => document.querySelector(selector);
  function renderTable(rows=data) {
    $('#table-body').innerHTML = rows.map(row => `<tr><td>${row.event_id}</td><td><span class="type-tag">${row.event_type}</span></td><td><span class="channel-tag">${row.channel==='web'?'Web':'Mobile app'}</span></td><td>${row.event_date}</td><td>$${row.amount.toFixed(2)}</td><td><span class="quality-tag">${row.quality}</span></td></tr>`).join('');
    $('#table-count').textContent = `Showing ${rows.length} rows`;
  }
  function renderChart(period='7') {
    const series=chartSets[period];
    $('#chart').innerHTML=series.map(([day,web,app])=>`<div class="bar-group"><div class="bar web" style="height:${web}%" title="Web ${web}"></div><div class="bar app" style="height:${app}%" title="Mobile app ${app}"></div><small>${day}</small></div>`).join('');
  }
  function setStage(name,state){const el=document.querySelector(`[data-stage="${name}"]`);el.classList.toggle('running',state==='running');el.classList.toggle('done',state==='done');}
  function runPipeline(){
    const button=$('#run-button'),progress=$('#run-progress'),fill=$('#progress-fill'),status=$('#pipeline-status');
    button.disabled=true;button.innerHTML='<span>◌</span> Running pipeline';progress.hidden=false;fill.style.width='0%';
    document.querySelectorAll('.stage').forEach(el=>el.classList.remove('running','done'));
    const stages=['ingest','validate','transform','load'];
    stages.forEach((stage,index)=>setTimeout(()=>{
      if(index>0)setStage(stages[index-1],'done');setStage(stage,'running');fill.style.width=`${(index+1)*25}%`;status.innerHTML='<i></i> RUNNING';
      if(index===stages.length-1)setTimeout(()=>{
        setStage(stage,'done');status.innerHTML='<i></i> SUCCEEDED';button.disabled=false;button.innerHTML='<span>▶</span> Run again';
        $('#last-run').textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit'}).format(new Date());
        $('#raw-count').textContent='1,248';$('#valid-count').textContent='1,211';$('#bad-count').textContent='37';$('#warehouse-count').textContent='1,184';
        $('#quality-score').textContent='97.0%';
      },650);
    },index*650));
  }
  $('#period-select').addEventListener('change',event=>renderChart(event.target.value));
  $('#run-button').addEventListener('click',runPipeline);
  $('#download-button').addEventListener('click',()=>{
    const columns=['event_id','event_type','channel','event_date','amount_usd','quality'];
    const csv=[columns.join(','),...data.map(r=>[r.event_id,r.event_type,r.channel,r.event_date,r.amount.toFixed(2),r.quality].join(','))].join('\n');
    const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));link.download='streamforge-warehouse-preview.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  });
  $('#help-button').addEventListener('click',()=>$('#about-dialog').showModal());
  $('#about-dialog').querySelector('.dialog-close').addEventListener('click',()=>$('#about-dialog').close());
  $('#about-dialog').querySelector('.dialog-done').addEventListener('click',()=>$('#about-dialog').close());
  renderTable();renderChart();
})();
