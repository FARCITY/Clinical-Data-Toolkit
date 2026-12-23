function clean(rows,id){
  const keys=Object.keys(rows[0]);
  id=id||keys[0];
  check(keys.includes(id),'未找到指定的编号列');
  const seen=new Map(),warnings=[],out=[];
  let missing=0,duplicates=0;
  const flag=(i,k,t)=>warnings.push([i+2,k,t]);
  rows.forEach((r,i)=>{
    const row=Object.fromEntries(keys.map(k=>{
      let s=String(r[k]).trim();
      if(/^(na|n\/a|null|nan|缺失|—|未填)$/i.test(s)&&k!==id)s='';
      if(!s){missing++;flag(i,k,'缺失');}
      return [k,s];
    }));
    if(row[id]){
      const last=seen.get(row[id]);
      if(last){
        if(JSON.stringify(last)===JSON.stringify(row)){duplicates++;flag(i,id,'与该编号首条完全相同，已去重');return;}
        flag(i,id,'编号冲突，保留供复核');
      }else seen.set(row[id],row);
    }
    for(const [k,lo,hi] of [['age',0,120],['tbsa_pct',0,100],['death_28d',0,1]]){
      if(row[k]&&(!Number.isFinite(+row[k])||+row[k]<lo||+row[k]>hi||(k==='death_28d'&&!Number.isInteger(+row[k]))))flag(i,k,'范围或格式异常，保留原值');
    }
    out.push(row);
  });
  const stats=keys.map(k=>{
    const a=out.map(r=>r[k]).filter(Boolean),n=a.length;
    const numeric=k!==id&&n&&a.every(x=>Number.isFinite(+x));
    const v=numeric?a.map(Number):[];
    return [k,n,out.length-n,new Set(a).size,numeric?(v.reduce((x,y)=>x+y,0)/n).toFixed(2):'—',numeric?med(v):'—'];
  });
  return {keys,out,missing,duplicates,warnings,stats};
}
function render(rows){
  const c=clean(rows,$('idcol').value.trim());
  return {rows:c.out,html:cards([['清洗后行数',c.out.length],['去除重复行',c.duplicates],['原始缺失单元格',c.missing]])+
    panel('质量检查 · '+c.warnings.length+' 项', (c.warnings.length?table(['原记录序号（含表头）','字段','处理方式'],c.warnings):'未发现预设问题。')+
    '<div class="actions"><button id="audit">下载检查日志</button></div>')+
    panel('字段概览',table(['列名','有效值','缺失','不同值','均值','中位数'],c.stats)+'<small>仅整列非空值均可转为数值时计算。异常值仍参与统计，请先复核日志。</small>')+
    panel('数据预览',table(c.keys,c.out.map(r=>Object.values(r))))};
}
function setup(){
  $('view').onclick=e=>{
    if(e.target.id==='audit')run(()=>{
      const a=clean(data,$('idcol').value.trim()).warnings;
      save('audit.csv',csv(a.map(([record,column,issue])=>({record,column,issue}))));
    });
  };
}

