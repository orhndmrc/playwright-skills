/*
 * Creator: Playwright 1.58.2
 * Browser: chromium 145.0.7632.6
 */

import { sleep } from 'k6'
import http from 'k6/http'

export const options = {}

export default function main() {
  let response

  response = http.get('https://practice.expandtesting.com/notes/app', {
    headers: {
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'u=0, i',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'document',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'none',
      'sec-fetch-user': '?1',
      'upgrade-insecure-requests': '1',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css',
    {
      headers: {
        accept: 'text/css,*/*;q=0.1',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=0',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'style',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/css/main.css?v=e64cd80e', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'u=0',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://code.jquery.com/jquery-3.6.3.min.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'u=1',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'cross-site',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'u=1',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.12.9/umd/popper.min.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      origin: 'https://practice.expandtesting.com',
      priority: 'u=1',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'cross-site',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://www.googletagmanager.com/gtag/js?id=G-90GRT6N40B', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'cross-site',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1056034821646296',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/logo.svg', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/js/main.3a0e5dfe.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/css/main.81996215.css', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/assets/plugins/back-to-top/back-to-top.min.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
        priority: 'u=2',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/js/main.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/script/script.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/socket.io/socket.io.min.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202603050101/show_ads_impl_fy2021.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/notes-app/static/media/landing-notes.b6ad74b66ce78910413cc8ac0fb3b945.svg',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie: 'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591351847&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_s=1&tag_exp=103116026%7E103200004%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=0&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=700&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/html/r20260312/r20190131/zrt_lookup_fy2021.html',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&adk=1812271804&adf=3025194257&lmt=1773591352&plat=3%3A16%2C4%3A16%2C9%3A32776%2C16%3A8388608%2C17%3A32%2C24%3A32%2C25%3A32%2C30%3A1081344%2C32%3A32%2C41%3A32%2C42%3A32%2C43%3A32&format=0x0&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&pra=5&aiof=9&asro=0&aiapm=0.1542&aiapmd=0.1423&aiapmi=0.16&aiapmid=1&aiact=0.0001&aiactd=0.0001&aicct=0.0001&aicctd=0.0001&ailct=0.0001&ailctd=0.0001&aimart=4&aimartd=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591352099&bpp=11&bdt=386&idt=166&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&nras=1&correlator=3978557078244&frm=20&pv=2&u_tz=-240&u_his=2&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=-12245933&ady=-12245933&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097123%2C95366176%2C95378425%2C95383700%2C95384194%2C95385284&oid=2&pvsid=2474452317491666&tmod=1858729187&uas=3&nvt=1&fsapi=1&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7Cs%7C&abl=NS&fu=32768&bc=31&bz=1.01&pgls=CAk.&ifi=1&uci=a!1&fsb=1&dtd=202',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=280&slotname=4970212221&adk=1343199418&adf=3478257414&pi=t.ma~as.4970212221&w=1200&fwrn=4&fwrnh=0&lmt=1773591352&rafmt=1&armr=3&format=1200x280&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&rpe=1&resp_fmts=3&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591352110&bpp=2&bdt=397&idt=199&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0&nras=1&correlator=3978557078244&frm=20&pv=1&rplot=4&u_tz=-240&u_his=2&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=32&ady=148&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097123%2C95366176%2C95378425%2C95383700%2C95384194%2C95385284&oid=2&pvsid=2474452317491666&tmod=1858729187&uas=3&nvt=1&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7CEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&pgls=CAk.&ifi=2&uci=a!2&fsb=1&dtd=209',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=1707672987&adf=4191303557&pi=t.ma~as.2406335743&w=189&fwrn=4&fwrnh=100&lmt=1773591352&rafmt=1&format=189x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591352112&bpp=1&bdt=399&idt=216&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280&nras=1&correlator=3978557078244&frm=20&pv=1&u_tz=-240&u_his=2&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=2&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097123%2C95366176%2C95378425%2C95383700%2C95384194%2C95385284&oid=2&pvsid=2474452317491666&tmod=1858729187&uas=3&nvt=1&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&pgls=CAk.&ifi=3&uci=a!3&fsb=1&dtd=220',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=1057120243&adf=1274008943&pi=t.ma~as.2406335743&w=189&fwrn=4&fwrnh=100&lmt=1773591352&rafmt=1&format=189x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591352112&bpp=1&bdt=398&idt=228&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280%2C189x600&nras=1&correlator=3978557078244&frm=20&pv=1&u_tz=-240&u_his=2&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=1011&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097123%2C95366176%2C95378425%2C95383700%2C95384194%2C95385284&oid=2&pvsid=2474452317491666&tmod=1858729187&uas=3&nvt=1&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&pgls=CAk.&ifi=4&uci=a!4&fsb=1&dtd=232',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5J3',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://ep1.adtrafficquality.google/getconfig/sodar?sv=200&tid=gda&tv=r20260312&st=env&sjk=2474452317491666',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/favicon.png', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5KF&sid=KSoqn42cACVDAh1QAC1k',
    '40',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5KG&sid=KSoqn42cACVDAh1QAC1k',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5LP&sid=KSoqn42cACVDAh1QAC1k',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5LR&sid=KSoqn42cACVDAh1QAC1k',
    '42["pageChange",{"page":"https://practice.expandtesting.com/notes/app"}]',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'cross-site',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5Ma&sid=KSoqn42cACVDAh1QAC1k',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591352$j60$l0$h0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html', {
    headers: {
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'u=0, i',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'iframe',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'cross-site',
      'sec-fetch-storage-access': 'active',
      'sec-fetch-user': '?1',
      'upgrade-insecure-requests': '1',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://www.google.com/recaptcha/api2/aframe', {
    headers: {
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'u=0, i',
      referer: 'https://practice.expandtesting.com/',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'iframe',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'cross-site',
      'sec-fetch-storage-access': 'active',
      'sec-fetch-user': '?1',
      'upgrade-insecure-requests': '1',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/sodar?id=sodar2&v=253&li=gda_r20260312&jk=2474452317491666&rc=',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://www.google.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/bg/Sxp98O1bmbCYeFip-KZB9cZRnxQomvkouMkuF8Ph_qE.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        referer: 'https://ep2.adtrafficquality.google/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://ep2.adtrafficquality.google/generate_204?vdkJ4w', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'i',
      referer: 'https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://ep1.adtrafficquality.google/pagead/sodar?id=sodar2&v=253&t=2&li=gda_r20260312&jk=2474452317491666&bg=!hoWlhefNAAYhAk0PAQI7AEcBe5WfOKTyMLfFpKW21c9DrMhYov8WBe1ftQfpcCaVViFsVBkoOL7Rm_ulKJqiuUNrbFOrbxmZzilMvvMRWwmRtaqgmId1ZgIAAABVUgAAAAVoAQd-ADd50IqaUZVvsjT5f3jVYhTQ09fFtzUuhw7sXIsHbRU-8UxBhX4S3yv3_8k8qO4jpSt5gtvxDt4MCgCKOi8h5fsQtKiIQ2-kTxLM-aq9lfI-aUZ_MOfWfVtDGT1B0vcQ4DVSbJpGIWVjZw0lwpThKHsjw6FfY3RrS6r6IxcCn0nJKTFCTlDcLcETHX7FriBJYyuVmvWm_HxRe0d3FsBQEpmdSuau5BsIf9h4aCsSx6eTqdVlTMEKqLETV3c-UIDHHmvSK_QImQKeiSbNjAdsuQryeDtZ87NgI_uq3q913Oo3EnIuyPaq94GuumkQvzeBWYA_-LYDZjRNc9tu438_mUu1VX-Rs26DSH9Ciwc0xU4fWSadgWAX0r6FA7RhlPQno1cXs8WGrtXX52j6zT6jpgTuNquKxPrEAmjAwms9fMOqxEWyolCQjApNK9xaTws-DOIis2qkuB88Evp02YcjaFqeEQmDPzhNTYNkQjNHHZlZ4ewQf-25cV0Nldt8WSGUAToC7Z6p8u8K9wBUO7OGTXOmTKcBALPHygFn9E74SLJtkwh0zxGO7nONzghyH01_AEP7KCnOlqVSFz-788C_T0_KQLO19y6Ao7zBnkJJ_9LCpoyF-xp-oJmR_CjxHOl6OS6ZaIP-iwSQmEtKMD_LAY6MRqp26qWKhXk_WdeRKkBsHZgxO8g7g6rVY7n-ovhLdK7UVgD1OQmere-BJS87oatOQpRy2BEKQaam3svlTSt6q10Zf3pwogGvik5_8GGwRXG2vwQkeXeIEePlkGFiVvjN0yawDm9fAdfUDZs8gIJCn3muiwNmZFKYDuDKSEBC5w1FwMSDK7fcS463l0q1k0pg3wpZxmOqyhBh0mLsUzO3ur5FhqObpHRYrCNc7Ac7MsFuXfsgBe2FYdRjU7RVEdmpitpFnsC080S4sYjarPWANLQ0j6iu8CQzVNHhdQrniqk1iXavjVcoY32m5hW7hzn2IGBL87D7BQPogJhbsLy4tiGIBa4emU181Ne5xEobz6hG68zGwGFHh-iut0swZX6XBtD871s1sHHQ04SVzuUeGKN1VPJKc7CeuhYkTP4QgdSZ8XEUYW9B6aO3gMxmTyP-djn9NtUiA2M6hgK4CdGaifPMOV5B-Q6mN-uXFuLcb1jXCj6sJA',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/notes/app/login', {
    headers: {
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      priority: 'u=0, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'document',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'same-origin',
      'sec-fetch-user': '?1',
      'upgrade-insecure-requests': '1',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591351847&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=2&tag_exp=103116026%7E103200004%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=0&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=scroll&epn.percent_scrolled=90&_et=2153&tfd=3289&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/css/main.css?v=e64cd80e', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"119a-19c1df01418"',
      priority: 'u=0',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://code.jquery.com/jquery-3.6.3.min.js', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.12.9/umd/popper.min.js', {
    headers: {
      Origin: 'https://practice.expandtesting.com',
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get('https://www.googletagmanager.com/gtag/js?id=G-90GRT6N40B', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1056034821646296',
    {
      headers: {
        Origin: 'https://practice.expandtesting.com',
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/logo.svg', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"84c-19c1df01418"',
      priority: 'i',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/js/main.3a0e5dfe.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:41:31 GMT',
      'if-none-match': 'W/"45791-19c1df17b78"',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/css/main.81996215.css', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:41:31 GMT',
      'if-none-match': 'W/"10b-19c1df17b78"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/assets/plugins/back-to-top/back-to-top.min.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
        'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
        'if-none-match': 'W/"b68-19c1df01418"',
        priority: 'u=2',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/js/main.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"a08-19c1df01418"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/script/script.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"1eb-19c1df01418"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/socket.io/socket.io.min.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g0$t1773591354$j58$l0$h0',
      'if-none-match': '"4.6.1"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591354858&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AAAAAAQ&_s=1&tag_exp=103116026%7E103200004%7E115616985%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=page_view&_ee=1&tfd=187&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202603050101/show_ads_impl_fy2021.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/html/r20260312/r20190131/zrt_lookup_fy2021.html',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&adk=1812271804&adf=3025194257&lmt=1773591354&plat=3%3A16%2C4%3A16%2C9%3A32776%2C16%3A8388608%2C17%3A32%2C24%3A32%2C25%3A32%2C30%3A1081344%2C32%3A32%2C41%3A32%2C42%3A32%2C43%3A32&format=0x0&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&pra=5&aiof=9&asro=0&aiapm=0.1542&aiapmd=0.1423&aiapmi=0.16&aiapmid=1&aiact=0.0001&aiactd=0.0001&aicct=0.0001&aicctd=0.0001&ailct=0.0001&ailctd=0.0001&aimart=4&aimartd=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591354894&bpp=2&bdt=114&idt=9&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&nras=1&correlator=1449816426352&frm=20&pv=2&u_tz=-240&u_his=3&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=-12245933&ady=-12245933&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097122%2C31097125%2C42532523%2C95378425%2C95381489%2C95383702%2C95384193%2C95385284%2C95379824&oid=2&pvsid=2726952052624588&tmod=1858729187&uas=3&nvt=1&fsapi=1&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7Cs%7C&abl=NS&fu=32768&bc=31&bz=1.01&ifi=1&uci=a!1&fsb=1&dtd=16',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=280&slotname=4970212221&adk=1343199418&adf=3478257414&pi=t.ma~as.4970212221&w=1200&fwrn=4&fwrnh=0&lmt=1773591354&rafmt=1&armr=3&format=1200x280&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&fwr=0&rpe=1&resp_fmts=3&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591354896&bpp=1&bdt=116&idt=25&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0&nras=1&correlator=1449816426352&frm=20&pv=1&rplot=4&u_tz=-240&u_his=3&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=32&ady=148&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097122%2C31097125%2C42532523%2C95378425%2C95381489%2C95383702%2C95384193%2C95385284%2C95379824&oid=2&pvsid=2726952052624588&tmod=1858729187&uas=3&nvt=1&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7CEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=2&uci=a!2&fsb=1&dtd=29',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=2124465669&adf=4191303557&pi=t.ma~as.2406335743&w=191&fwrn=4&fwrnh=100&lmt=1773591354&rafmt=1&format=191x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591354897&bpp=1&bdt=117&idt=34&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280&nras=1&correlator=1449816426352&frm=20&pv=1&u_tz=-240&u_his=3&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=2&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097122%2C31097125%2C42532523%2C95378425%2C95381489%2C95383702%2C95384193%2C95385284%2C95379824&oid=2&pvsid=2726952052624588&tmod=1858729187&uas=3&nvt=1&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=3&uci=a!3&fsb=1&dtd=36',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=1057120243&adf=1274008943&pi=t.ma~as.2406335743&w=189&fwrn=4&fwrnh=100&lmt=1773591354&rafmt=1&format=189x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&aieuf=1&aicrs=1&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591354897&bpp=1&bdt=117&idt=40&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280%2C191x600&nras=1&correlator=1449816426352&frm=20&pv=1&u_tz=-240&u_his=3&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=1011&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097122%2C31097125%2C42532523%2C95378425%2C95381489%2C95383702%2C95384193%2C95385284%2C95379824&oid=2&pvsid=2726952052624588&tmod=1858729187&uas=3&nvt=1&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=4&uci=a!4&fsb=1&dtd=42',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://ep1.adtrafficquality.google/getconfig/sodar?sv=200&tid=gda&tv=r20260312&st=env&sjk=2726952052624588',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5wc',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/favicon.png', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=KSoqn42cACVDAh1QAC1k; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"4ac-19c1df01418"',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app/login',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2.js', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html', {
    headers: {
      Referer: 'https://practice.expandtesting.com/',
      'Upgrade-Insecure-Requests': '1',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    },
  })

  response = http.get('https://www.google.com/recaptcha/api2/aframe', {
    headers: {
      Referer: 'https://practice.expandtesting.com/',
      'Upgrade-Insecure-Requests': '1',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    },
  })

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5xl&sid=6L1Rx0ICTYdLUQRWAC1m',
    '40',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0; io=6L1Rx0ICTYdLUQRWAC1m',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5xm&sid=6L1Rx0ICTYdLUQRWAC1m',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0; io=6L1Rx0ICTYdLUQRWAC1m',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/bg/Sxp98O1bmbCYeFip-KZB9cZRnxQomvkouMkuF8Ph_qE.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://ep2.adtrafficquality.google/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/sodar?id=sodar2&v=253&li=gda_r20260312&jk=2726952052624588&rc=',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://www.google.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5y-&sid=6L1Rx0ICTYdLUQRWAC1m',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0; io=6L1Rx0ICTYdLUQRWAC1m',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5y-.0&sid=6L1Rx0ICTYdLUQRWAC1m',
    '42["pageChange",{"page":"https://practice.expandtesting.com/notes/app/login"}]',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0; io=6L1Rx0ICTYdLUQRWAC1m',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://ep2.adtrafficquality.google/generate_204?GLqakA', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'i',
      referer: 'https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoI5-6&sid=6L1Rx0ICTYdLUQRWAC1m',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591354$j58$l0$h0; io=6L1Rx0ICTYdLUQRWAC1m',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://ep1.adtrafficquality.google/pagead/sodar?id=sodar2&v=253&t=2&li=gda_r20260312&jk=2726952052624588&bg=!UlGlUTPNAAYhAk0PAQI7AEcBe5WfOOKfqccOs5pih7uUEicFHJxPkR5sCzFFUq1J5JaWL36U_62_ARa5nMkicCI8gbxePab-Q4hiGX1z4r88uZTlnyMeJgIAAABdUgAAAAdoAQd-ADejfmWq-QQ51diMXsHlCpazZK_aDm9PkgPPEg2F8EwLF60I0ebr4_tJUxGJysezRT7qBeEOatYBmQKYuuNcTDe_-sJ_lie4TKALJBZl6aqpT4jpiOgjIezlyd3hljRqQynaMNw22EPnNPgcAgI-wkyF0A95tRgSXvp__n6Cu4jiWvMtClXDwiOh5-mXqbmB_LAFuIzd_YQLBAh-yuix8Sljpuwr18K54oIJNPISjPGaEfc3H9ETUdk3tSwTqxcfugvbLhhlkU0TiYDrFL-Im-5u6EAmGInxucb036G3YZS51XXY0CCcXEVRIDY15E_3v1RQFGLjcML3o1RzNmUfhwOaoAp_OPyYjls_0RalBRdxb07A4aXFHlG1Xaeopu1ryC1DMRMuZhf06UPNV1GNS5rosHNImdTESrytHYEMYGZ1LrmTm1xeBHItsyBBh7XcNtOZUmOmVosBl9zsILfzNszXCvB23oOmr5V1UQCocqvfTtboEhNykyUURomwZkkzmwFtMGrZL31Nc8-qPtf8YODIFCJbRLsUAiDd8F61GrBf7B73NLDOfldMexTtyniqXTTuaYz9d-ziM-XS_Osox_-cZsdXgFznY6cY8rNqAH09u1VaN-JKQ_7HdLhCccXhYh59EcR5jfFjMenybe_bSI63RWvESfr8r6m5GBhOvUoMNZ-Jyj8vV1qbYZPNWSaD-ewskrB8oW96mfJZ9QDNfCGjISFIZ_KiGON1JJw64XtWphdpHk2-SIikSUDB-HTx_OM1zJjG6tcyzjqwqMRgK08S7f_VPSIpQRNGy-L5lsNbr5eBYxIouwpDJgzYjNWiT-Fx5w4co0ohGRvOr3s-5CrEsfDYeAtWUZl_WsKJVQsiHvYc-9_ILS9BbIj3U8w199Y2hqGdZrdxJ-fITyYgFGE9fosZlvTf4X1BD-PyWm3GmLaAPDWRfEVLfuepydA81WzSXg',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/gen_204?id=ama_stats&wpc=ca-pub-1056034821646296&su=practice.expandtesting.com&eid=31097122%2C31097125%2C42532523%2C95378425%2C95381489%2C95383702%2C95384193%2C95385284%2C95379824&doc=complete&pg_h=900&pg_w=1265&pg_hs=900&c=0&aa_c=0&d=0&all_d=0&ard=0&all_ard=0&dt=d',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591354858&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=2&tag_exp=103116026%7E103200004%7E115616985%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=scroll&epn.percent_scrolled=90&_et=3&tfd=5193&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591354858&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEEAAAQ&_s=3&tag_exp=103116026%7E103200004%7E115616985%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=form_start&ep.form_id=&ep.form_name=&ep.form_destination=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&epn.form_length=3&ep.first_field_id=email&ep.first_field_name=email&ep.first_field_type=text&epn.first_field_position=1&_et=10883&tfd=16083&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://practice.expandtesting.com/notes/api/users/login',
    '{"email":"user888@gmail.com","password":"abc123"}',
    {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'application/json',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591365$j47$l0$h0',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app/login',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      accept: 'application/json, text/plain, */*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591365$j47$l0$h0',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'x-auth-token': '9a9cafccdb48480995fb4c5576ec1b83bcbf5a60c93047278128a8d86abb28c1',
    },
  })

  response = http.get('https://practice.expandtesting.com/assets/images/favicon.png', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591365$j47$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"4ac-19c1df01418"',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/notes-app/static/media/add-note-illustration.f6b9abf9662f83e71ae5d62919352c3a.svg',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591365$j47$l0$h0',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591354858&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=4&tag_exp=103116026%7E103200004%7E115616985%7E115938466%7E115938469%7E116024733%7E117484252&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&sid=1773591352&sct=1&seg=1&dt=Notes+React+Application+for+Automation+Testing+Practice&en=page_view&_et=12988&tfd=29081&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://practice.expandtesting.com/notes/api/notes/',
    '{"title":"abcyuu","description":"frfggtr","category":"Home","completed":false}',
    {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'application/json',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591378$j34$l0$h0',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'x-auth-token': '9a9cafccdb48480995fb4c5576ec1b83bcbf5a60c93047278128a8d86abb28c1',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/notes/app', {
    headers: {
      accept:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      'cache-control': 'max-age=0',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591378$j34$l0$h0',
      'if-none-match': 'W/"296a-Fq4r6PWl3m2sy0N+lYEPcCJIJJ8"',
      priority: 'u=0, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'document',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'same-origin',
      'sec-fetch-user': '?1',
      'upgrade-insecure-requests': '1',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591354858&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AAAAAAQ&_s=5&tag_exp=103116026%7E103200004%7E115616985%7E115938466%7E115938469%7E116024733%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp%2Flogin&dt=Notes+React+Application+for+Automation+Testing+Practice&en=user_engagement&_et=21641&tfd=45713&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/css/main.css?v=e64cd80e', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"119a-19c1df01418"',
      priority: 'u=0',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://code.jquery.com/jquery-3.6.3.min.js', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get(
    'https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.12.9/umd/popper.min.js', {
    headers: {
      Origin: 'https://practice.expandtesting.com',
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get('https://www.googletagmanager.com/gtag/js?id=G-90GRT6N40B', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1056034821646296',
    {
      headers: {
        Origin: 'https://practice.expandtesting.com',
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/logo.svg', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"84c-19c1df01418"',
      priority: 'i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/js/main.3a0e5dfe.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:41:31 GMT',
      'if-none-match': 'W/"45791-19c1df17b78"',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/notes-app/static/css/main.81996215.css', {
    headers: {
      accept: 'text/css,*/*;q=0.1',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:41:31 GMT',
      'if-none-match': 'W/"10b-19c1df17b78"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'style',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/assets/plugins/back-to-top/back-to-top.min.js',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
        'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
        'if-none-match': 'W/"b68-19c1df01418"',
        priority: 'u=2',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'script',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/js/main.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"a08-19c1df01418"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/script/script.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"1eb-19c1df01418"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://practice.expandtesting.com/socket.io/socket.io.min.js', {
    headers: {
      accept: '*/*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-none-match': '"4.6.1"',
      priority: 'u=2',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'script',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202603050101/show_ads_impl_fy2021.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://practice.expandtesting.com/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/html/r20260312/r20190131/zrt_lookup_fy2021.html',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&adk=1812271804&adf=3025194257&lmt=1773591400&plat=3%3A16%2C4%3A16%2C9%3A32776%2C16%3A8388608%2C17%3A32%2C24%3A32%2C25%3A32%2C30%3A1081344%2C32%3A32%2C41%3A32%2C42%3A32%2C43%3A32&format=0x0&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&pra=5&aiof=9&asro=0&aiapm=0.1542&aiapmd=0.1423&aiapmi=0.16&aiapmid=1&aiact=0.0001&aiactd=0.0001&aicct=0.0001&aicctd=0.0001&ailct=0.0001&ailctd=0.0001&aimart=4&aimartd=4&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591400518&bpp=2&bdt=102&idt=12&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&nras=1&correlator=3710500522463&frm=20&pv=2&u_tz=-240&u_his=4&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=-12245933&ady=-12245933&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097043%2C31097123%2C95378429%2C95383701%2C95384193%2C95385284%2C95372615&oid=2&pvsid=4566187929473131&tmod=1858729187&uas=3&nvt=2&fsapi=1&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7Cs%7C&abl=NS&fu=32768&bc=31&bz=1.01&ifi=1&uci=a!1&fsb=1&dtd=20',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=280&slotname=4970212221&adk=1343199418&adf=3478257414&pi=t.ma~as.4970212221&w=1200&fwrn=4&fwrnh=0&lmt=1773591400&rafmt=1&armr=3&format=1200x280&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&rpe=1&resp_fmts=3&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591400520&bpp=1&bdt=104&idt=23&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0&nras=1&correlator=3710500522463&frm=20&pv=1&rplot=4&u_tz=-240&u_his=4&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=32&ady=148&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097043%2C31097123%2C95378429%2C95383701%2C95384193%2C95385284%2C95372615&oid=2&pvsid=4566187929473131&tmod=1858729187&uas=3&nvt=2&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7CEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=2&uci=a!2&fsb=1&dtd=26',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=2124465669&adf=4191303557&pi=t.ma~as.2406335743&w=191&fwrn=4&fwrnh=100&lmt=1773591400&rafmt=1&format=191x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591400520&bpp=1&bdt=104&idt=31&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280&nras=1&correlator=3710500522463&frm=20&pv=1&u_tz=-240&u_his=4&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=2&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097043%2C31097123%2C95378429%2C95383701%2C95384193%2C95385284%2C95372615&oid=2&pvsid=4566187929473131&tmod=1858729187&uas=3&nvt=2&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=3&uci=a!3&fsb=1&dtd=34',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get(
    'https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-1056034821646296&output=html&h=600&slotname=2406335743&adk=1057120243&adf=1274008943&pi=t.ma~as.2406335743&w=189&fwrn=4&fwrnh=100&lmt=1773591400&rafmt=1&format=189x600&url=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fwr=0&fwrattr=true&rpe=1&resp_fmts=4&uach=WyJXaW5kb3dzIiwiMTkuMC4wIiwieDg2IiwiIiwiMTQ1LjAuNzYzMi42IixudWxsLDAsbnVsbCwiNjQiLFtbIkNocm9taXVtIiwiMTQ1LjAuNzYzMi42Il0sWyJOb3Q6QS1CcmFuZCIsIjk5LjAuMC4wIl1dLDBd&abgtt=6&dt=1773591400520&bpp=1&bdt=104&idt=38&shv=r20260312&mjsv=m202603050101&ptt=9&saldr=aa&abxe=1&cookie_enabled=1&eoidce=1&prev_fmts=0x0%2C1200x280%2C191x600&nras=1&correlator=3710500522463&frm=20&pv=1&u_tz=-240&u_his=4&u_h=720&u_w=1280&u_ah=720&u_aw=1280&u_cd=32&u_sd=1&dmc=8&adx=1011&ady=526&biw=1265&bih=720&scr_x=0&scr_y=0&eid=31097043%2C31097123%2C95378429%2C95383701%2C95384193%2C95385284%2C95372615&oid=2&pvsid=4566187929473131&tmod=1858729187&uas=3&nvt=2&ref=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&fc=1920&brdim=10%2C10%2C10%2C10%2C1280%2C0%2C1298%2C810%2C1280%2C720&vis=1&rsz=%7C%7ClEe%7C&abl=CS&pfx=0&fu=128&bc=31&bz=1.01&ifi=4&uci=a!4&fsb=1&dtd=40',
    {
      headers: {
        Referer: 'https://practice.expandtesting.com/',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      accept: 'application/json, text/plain, */*',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-none-match': 'W/"42-+gnRam/I/fj7L6+KoS9/Dl6iEoo"',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'x-auth-token': '9a9cafccdb48480995fb4c5576ec1b83bcbf5a60c93047278128a8d86abb28c1',
    },
  })

  response = http.get(
    'https://ep1.adtrafficquality.google/getconfig/sodar?sv=200&tid=gda&tv=r20260312&st=env&sjk=4566187929473131',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH4U',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://practice.expandtesting.com/assets/images/favicon.png', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      cookie:
        'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=6L1Rx0ICTYdLUQRWAC1m; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0',
      'if-modified-since': 'Mon, 02 Feb 2026 10:39:59 GMT',
      'if-none-match': 'W/"4ac-19c1df01418"',
      priority: 'u=1, i',
      referer: 'https://practice.expandtesting.com/notes/app',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2.js', {
    headers: {
      'sec-ch-ua-platform': '"Windows"',
      Referer: 'https://practice.expandtesting.com/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
    },
  })

  response = http.get('https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html', {
    headers: {
      Referer: 'https://practice.expandtesting.com/',
      'Upgrade-Insecure-Requests': '1',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    },
  })

  response = http.get('https://www.google.com/recaptcha/api2/aframe', {
    headers: {
      Referer: 'https://practice.expandtesting.com/',
      'Upgrade-Insecure-Requests': '1',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    },
  })

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH5f&sid=XKhK6zIfE8EPpHHGAC14',
    '40',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0; io=XKhK6zIfE8EPpHHGAC14',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH5g&sid=XKhK6zIfE8EPpHHGAC14',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0; io=XKhK6zIfE8EPpHHGAC14',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/pagead/sodar?id=sodar2&v=253&li=gda_r20260312&jk=4566187929473131&rc=',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://www.google.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://pagead2.googlesyndication.com/bg/Sxp98O1bmbCYeFip-KZB9cZRnxQomvkouMkuF8Ph_qE.js',
    {
      headers: {
        'sec-ch-ua-platform': '"Windows"',
        Referer: 'https://ep2.adtrafficquality.google/',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH6n&sid=XKhK6zIfE8EPpHHGAC14',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0; io=XKhK6zIfE8EPpHHGAC14',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH6n.0&sid=XKhK6zIfE8EPpHHGAC14',
    '42["pageChange",{"page":"https://practice.expandtesting.com/notes/app"}]',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'content-type': 'text/plain;charset=UTF-8',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0; io=XKhK6zIfE8EPpHHGAC14',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get('https://ep2.adtrafficquality.google/generate_204?H3F3Tg', {
    headers: {
      accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'accept-encoding': 'gzip, deflate, br, zstd',
      'accept-language': 'en-US,en;q=0.9',
      priority: 'i',
      referer: 'https://ep2.adtrafficquality.google/sodar/sodar2/253/runner.html',
      'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'image',
      'sec-fetch-mode': 'no-cors',
      'sec-fetch-site': 'same-origin',
      'sec-fetch-storage-access': 'active',
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    },
  })

  response = http.get(
    'https://practice.expandtesting.com/socket.io/?EIO=4&transport=polling&t=PpoIH8O&sid=XKhK6zIfE8EPpHHGAC14',
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591400$j12$l0$h0; io=XKhK6zIfE8EPpHHGAC14',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.get(
    'https://ep1.adtrafficquality.google/pagead/sodar?id=sodar2&v=253&t=2&li=gda_r20260312&jk=4566187929473131&bg=!5eal5oTNAAYhAk0PAQI7AEcBe5WfOAiZNKOT4xVViKB8L5k6NrtWii-e9eh9SfKDEnjJthoJ-sMOODNhkd6hikRFkweyWrGzV4b4nRtR1tSnxAYqvsJ5vQIAAABOUgAAAAdoAQd-ADdzi9hxE3pThT8cw59ZzUdd0Oj8TB1dj2_tw7JcvjD6q21Or0yAqr3g7YJPMjUsyKctYYUGdyGWCgCMxQM3sXAxLk8Cmn6q1BqBVcL7AT4BmIaP1Fjcbk8BMsg2THgEbx34EJ-wk9KVTeuDC-ibwYKIS8AYD4nGoIWJh2q4L8IPYox8xi47YBpEI_g0--B2vFhvI2M7DImZI4Plbg6AkC7MHWktvqaJhyex90YSHJ_2tQdJUvSdIgrSHxiHt-w7gUTIJPFaGi2ZAqEGNyaGV8XjKsRdrvS5gbQxaQ3FSFuxENcxnoseLX20SkW4jMwrBiNF1oUi8PrxPA3o9ErePUqHfy6x78tS4Ek5FN0EQiKScQAnBP9tRgSfMjV1m7RAj-Wn2tAqZNf-il2gme_cZJqTKwOIVH-18ef6P1AOpR9-ZGHEQ2o15Fga7r8sOWktazvu6c_IqJFs5iXVcO4E9_hiZ5N-yuP2VxJfxZ8OLNh9Ta5Bkg1eE_Y4RP6CmoMRilzHBHi97qBtA9Aryd7sTGgRY9csNcoehR5LiD6jX0T8MgM8VsT5sNtz1nPFkUrMN7Ki6iXqT2A48sVkSjuT4w7xcmaXaLZH0vlonBRYqwzMzzZjkfzPWxpdtWIp1jELP-HJoJ6HmY50z1fOtAfPbIisIV8axo-F5-pJWj4FdyYe1NIDfw7vtsLjuytCEmio_JBJWu9xNAiVSeFO9k-WWJUzqmzKsto2kiAxsZsEpBrGQuI4H4XZRXM_hcy2uO-u2OsTXA_KKswIEMACnsaTCIziJUqBKKU2ZADUadVzMj0mX6VswHuz_wCrgbW2yboc_rEFFO9WY9tcxd1KMBMtq7gqVAPaK2o-y7NnygvPyCTDgSWtz_-mhkQzYbenhp9z3dpuZZUs8aeAzG2grNhHBBRtFluM_j_2WyAXVQbAqAlxrjirnbcUZoU5k94ncoq1E2WUzE_fWKuPeIf_ukfPlRuF7lBJKL2Dgm6yfFQ8U7lo_0oI-xCAX2Bh5R0o21Ime_00OqBfF7HY6UFo_qSIemW5IK-D-NNIGU7xI-REYV0VjHXyX50NmiR0xBLK4y2hHc5FvwR4jFCLI2D-lvUCzQBrqPOEpjLEnTefZYcXa4TzGDG7M6fq1WDuK5OR-OfC8C5agbHHVON6OvI7',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591400506&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AAAAAAQ&_s=1&tag_exp=103116026%7E103200004%7E115616986%7E115938466%7E115938468%7E116024733%7E117384405%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=page_view&_ee=1&tfd=1475&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.post(
    'https://www.google-analytics.com/g/collect?v=2&tid=G-90GRT6N40B&gtm=45je63b1v895207143za200zd895207143&_p=1773591400506&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1345357022.1773591352&ul=en-us&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&are=1&frm=0&pscdl=noapi&_eu=AEAAAAQ&_s=2&tag_exp=103116026%7E103200004%7E115616986%7E115938466%7E115938468%7E116024733%7E117384405%7E117484252&sid=1773591352&sct=1&seg=1&dl=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dr=https%3A%2F%2Fpractice.expandtesting.com%2Fnotes%2Fapp&dt=Notes+React+Application+for+Automation+Testing+Practice&en=scroll&epn.percent_scrolled=90&_et=1274&tfd=6481&uafvl=Chromium%3B145.0.7632.6%7CNot%253AA-Brand%3B99.0.0.0',
    null,
    {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'cross-site',
        'sec-fetch-storage-access': 'active',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  response = http.del(
    'https://practice.expandtesting.com/notes/api/notes/69b6db68c7d259029523ba9e',
    null,
    {
      headers: {
        accept: 'application/json, text/plain, */*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=XKhK6zIfE8EPpHHGAC14; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591401$j11$l0$h0',
        origin: 'https://practice.expandtesting.com',
        priority: 'u=1, i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
        'x-auth-token': '9a9cafccdb48480995fb4c5576ec1b83bcbf5a60c93047278128a8d86abb28c1',
      },
    }
  )

  response = http.get(
    'https://practice.expandtesting.com/notes-app/static/media/add-note-illustration.f6b9abf9662f83e71ae5d62919352c3a.svg',
    {
      headers: {
        accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        cookie:
          'express:sess=eyJmbGFzaCI6e319; express:sess.sig=tdt42nQZiQvICqmrvHQ1_16fHk0; _ga=GA1.1.1345357022.1773591352; io=XKhK6zIfE8EPpHHGAC14; _ga_90GRT6N40B=GS2.1.s1773591352$o1$g1$t1773591401$j11$l0$h0',
        'if-modified-since': 'Mon, 02 Feb 2026 10:41:31 GMT',
        'if-none-match': 'W/"1f93-19c1df17b78"',
        priority: 'i',
        referer: 'https://practice.expandtesting.com/notes/app',
        'sec-ch-ua': '"Chromium";v="145", "Not:A-Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'image',
        'sec-fetch-mode': 'no-cors',
        'sec-fetch-site': 'same-origin',
        'user-agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
      },
    }
  )

  // Automatically added sleep
  sleep(1)
}
