import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const code=html.match(/<script id="calculation-model">([\s\S]*?)<\/script>/)[1];
const context={};vm.createContext(context);vm.runInContext(code,context);
const base={years:10,monthlyContribution:568,deductionValue:.251,contributionGrowth:.036,annualReturn:.12,fee:0,taxMethod:'stock-lager',threshold:67500,otherIncome:0,refundTax:0,capitalTax:.37};
const calc=overrides=>context.calculate({...base,...overrides});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} differs from ${b}`);
// Zero return: no investment taxes, net contributions remain available.
let d=calc({years:1,annualReturn:0});near(d[1].investment,568*(1-.251)*12);near(d[1].refund,6816);
near(d[1].deposits,5105.184);
// One-year monthly deposits independently verified by an annuity formula.
const monthlyRate=1.12**(1/12)-1,monthlyNet=568*(1-.251);
const gross=monthlyNet*((1+monthlyRate)**12-1)/monthlyRate;
d=calc({years:1});near(d[1].investment,gross-(gross-5105.184)*.27);
// Progressive tax and exhausted low-rate band.
d=calc({years:1,otherIncome:67500});near(d[1].investment,gross-(gross-5105.184)*.42);
// ASK and capital income have their own annual tax rates.
near(calc({years:1,taxMethod:'ask'})[1].investment,gross-(gross-5105.184)*.17);
near(calc({years:1,taxMethod:'capital-lager'})[1].investment,gross-(gross-5105.184)*.37);
// A yearly realization comparator must retain untaxed capital between years.
d=calc({taxMethod:'realization'});let balance=0,deposits=0;
for(let y=1;y<=10;y++){const c=monthlyNet*1.036**(y-1);for(let m=0;m<12;m++){balance=balance*(1+monthlyRate)+c;deposits+=c;}const gain=Math.max(0,balance-deposits);near(d[y].investment,balance-Math.min(gain,67500)*.27-Math.max(0,gain-67500)*.42);}
// Tax on refund changes only refund. Fees change only investment.
const initial=calc();d=calc({refundTax:.3});near(d[10].refund,initial[10].refund*.7);near(d[10].investment,initial[10].investment);
const fees=calc({fee:.01});assert.ok(fees[10].investment<initial[10].investment);near(fees[10].refund,initial[10].refund);
// Losses do not produce an immediate cash tax refund.
near(calc({years:1,annualReturn:-.1})[1].tax,0);
// Explicit zero budget remains zero. Horizon length does not rewrite previous results.
for(const row of calc({monthlyContribution:0}))near(row.investment+row.refund+row.deposits,0);
const long=calc({years:30});near(long[10].investment,initial[10].investment);near(long[10].refund,initial[10].refund);
assert.ok(calc({annualReturn:.20,years:30})[30].gap>0);
assert.ok(calc({annualReturn:0,years:30})[30].gap<0);
for(const script of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1]);
console.log('PASS: net budget, monthly compounding, tax methods, thresholds, refunds, fees, losses, zero and horizon.');
console.log(JSON.stringify({etf10:initial[10],realization10:d=calc({taxMethod:'realization'})[10]},null,2));
