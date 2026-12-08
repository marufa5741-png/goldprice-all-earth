// GoldPrice All Earth - LIVE Auto Price + Date
// Design বদলাবে না - শুধু দাম + Date Auto বদলাবে

async function updateGoldLive(){
  try{
    const goldRes = await fetch('https://data-asg.goldprice.org/dbXRates/USD');
    const goldData = await goldRes.json();
    const usdPerOz = goldData.items[0].curr;
    const usdInrRes = await fetch('https://open.er-api.com/v6/latest/USD');
    const usdInrData = await usdInrRes.json();
    const usdInr = usdInrData.rates.INR;
    const perGram24 = (usdPerOz / 31.1035) * usdInr * 1.07;
    const perGram22 = perGram24 * 0.916;
    const perGram18 = perGram24 * 0.75;
    const perGram14 = perGram24 * 0.583;
    const perGram10 = perGram24 * 0.417;
    const fmt = (n) => Math.round(n).toLocaleString('en-IN');
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-GB', { weekday:'short', day:'2-digit', month:'short', year:'numeric' });
    document.querySelectorAll('[data-gold-date]').forEach(el => el.textContent = dateStr);
    const hero10 = document.querySelector('[data-gold-hero-10g]');
    if(hero10) hero10.textContent = 'Rs ' + fmt(perGram24*10) + ' / 10g - 24K';
    const prices = { '24K': perGram24, '22K': perGram22, '18K': perGram18, '14K': perGram14, '10K': perGram10 };
    for(const k in prices){
      document.querySelectorAll('[data-gold-'+k+'-1g]').forEach(el => el.textContent = 'Rs ' + fmt(prices[k]));
      document.querySelectorAll('[data-gold-'+k+'-10g]').forEach(el => el.textContent = 'Rs ' + fmt(prices[k]*10));
      document.querySelectorAll('[data-gold-'+k+'-tola]').forEach(el => el.textContent = 'Rs ' + fmt(prices[k]*11.66));
    }
    window.GOLD_LIVE_24K = perGram24;
    window.GOLD_LIVE_22K = perGram22;
    window.GOLD_LIVE_18K = perGram18;
    const upd = document.querySelector('[data-gold-updated]');
    if(upd) upd.textContent = 'Updated: ' + today.toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}) + ' IST | Source: Live International Spot + India Premium';
  }catch(e){
    console.log('Gold Live API failed, পুরোনো দাম থাকবে:', e);
  }
}
document.addEventListener('DOMContentLoaded', updateGoldLive);
