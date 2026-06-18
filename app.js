const data={
  updatedAt:"2026-06-18T16:48:45.050Z",
  totalTrades:32,wins:19,losses:13,winRate:59.4,netProfit:123.09,
  strategies:[
    {strategy:"Stochastic Reversal",closed:7,wins:6,losses:1,winRate:85.7,lossRate:14.3,netPnl:43.29},
    {strategy:"Breakout",closed:12,wins:8,losses:4,winRate:66.7,lossRate:33.3,netPnl:74.30},
    {strategy:"RSI Reversal",closed:5,wins:3,losses:2,winRate:60,lossRate:40,netPnl:23.39},
    {strategy:"EMA Trend",closed:5,wins:2,losses:3,winRate:40,lossRate:60,netPnl:-12.55},
    {strategy:"Bollinger Reversion",closed:3,wins:0,losses:3,winRate:0,lossRate:100,netPnl:-5.34}
  ]
};
const money=value=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
document.querySelector("#metrics").innerHTML=[
  ["Closed trades",data.totalTrades],["Win rate",`${data.winRate.toFixed(1)}%`],
  ["Wins / losses",`${data.wins} / ${data.losses}`],["Net profit",money(data.netProfit)]
].map(([label,value])=>`<article class="metric"><span>${label}</span><strong>${value}</strong></article>`).join("");
document.querySelector("#strategies").innerHTML=data.strategies.map(item=>`<tr>
  <td class="strategy">${item.strategy}</td><td>${item.closed}</td><td class="win">${item.wins}</td><td class="loss">${item.losses}</td>
  <td><span class="rate win">${item.winRate.toFixed(1)}%</span></td><td><span class="rate loss">${item.lossRate.toFixed(1)}%</span></td>
  <td class="${item.netPnl>=0?"profit":"loss"}">${item.netPnl>=0?"+":""}${money(item.netPnl)}</td>
</tr>`).join("");
document.querySelector("#updated").textContent=`Updated ${new Date(data.updatedAt).toLocaleString()}`;
