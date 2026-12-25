import { ArrowUpRight } from 'lucide-react'

export function OffPitchSection() {
  return (
    <section className="style-story" id="off-pitch" aria-labelledby="style-heading">
      <img src="/images/son/son-editorial-bw.jpg" alt="Son in a white shirt in a black and white studio portrait" loading="lazy"/>
      <div>
        <h2 id="style-heading">Off the<br/>pitch</h2>
        <p>Read SON backwards, then add his shirt number. In 2022, Son put NOS7 on a T-shirt and launched his own fashion label in Seoul.</p>
        <a className="outlink" href="https://nos7.com/" target="_blank" rel="noreferrer">Explore NOS7 <ArrowUpRight size={20}/></a>
      </div>
      <img src="/images/son/son-ck-denim.jpg" alt="Son in a full denim look against a grey backdrop" loading="lazy"/>
    </section>
  )
}
