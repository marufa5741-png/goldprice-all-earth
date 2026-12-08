// GoldPrice - FIXED Auto - পুরোনো দামকে Live দাম দিয়ে বদলাবে
async function fixGold(){
  try{
    const r1 = await fetch('https://data-asg.goldprice.org/dbXRates/USD');
    const d1 = await r1.json();
    const usdPerOz = d1.items[0].curr;
    const r2 = await fetch('https://open.er-api.com/v6/latest/USD');
    const d2 = await r2.json();
    const usdInr = d2.rates.INR;
    const p24 = (usdPerOz / 31.1035) * usdInr * 1.07;
    const fmt = (n) => Math.round(n).toLocaleString('en-IN');
    // Hero - 1,34,500 খুঁজে বদলাও
    document.body.innerHTML = document.body.innerHTML.replace(/1,34,500/g, fmt(p24*10)).replace(/13,450/g, fmt(p24)).replace(/12,320/g, fmt(p24*0.916)).replace(/10,088/g, fmt(p24*0.75));
    console.log('Gold Fixed:', fmt(p24));
  }catch(e){ console.log('Live failed'); }
}
setTimeout(fixGold, 1000);
