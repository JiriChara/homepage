import meCv from '../../../assets/me-cv.jpg';

export default function CvIntro() {
  return (
    <section>
      <section className="container mx-auto flex flex-col md:flex-row border-b-2 border-sky-400 relative">
        <div>
          <h2 className="text-2xl mb-1 font-bold">Curriculum Vitae</h2>
        </div>

        <div>
          <img
            className="md:max-h-[300px] border-t-2 border-x-2 border-sky-400 md:border-2 xl:border-0 lg:max-h-[350px] lg:h-[350px] xl:max-h-[450px] xl:h-[450px] md:absolute xl:rotate-[-5deg] round xl:top-0 md:right-0 xl:right-4 shadow"
            src={meCv}
            alt="Jiří Chára"
          />
        </div>
      </section>

      <section className="container mx-auto flex flex-col md:flex-row">
        <dl>
          <dd>
            <small>Cell: +49 163 8522883</small>
          </dd>
          <dd>
            <small>
              Email:
              {' '}
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href="mailto:jiri@chara.vip"
              >
                jiri@chara.vip
              </a>
            </small>
          </dd>
        </dl>
      </section>

      <section className="container mx-auto">
        <div className="flex flex-col md:flex-row flex-wrap gap-2 mt-4 md:w-2/3">
        <a
          className="border-2 border-sky-400 rounded px-3 py-1 text-center hover:brightness-125"
          href="/cv/jiri-chara-cv-en.pdf"
          download
        >
          Download CV (English)
        </a>
        <a
          className="border-2 border-sky-400 rounded px-3 py-1 text-center hover:brightness-125"
          href="/cv/jiri-chara-lebenslauf-de.pdf"
          download
        >
          Lebenslauf herunterladen (Deutsch)
        </a>
        </div>
      </section>

      <section className="container mx-auto flex flex-col md:flex-row">
        <div className="md:w-2/3 mt-4">
          <em className="text-gray-500">
            <small>
              Web development is my passion! My professional journey with the web began in early
              2011 and continues to this day. I love learning new things and constantly improving
              myself — both professionally and personally. My lifelong goal is to
              {' '}
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href="https://twitter.com/hashtag/BeatYesterday"
              >
                <strong>#BeatYesterday</strong>
              </a>
              .
              <br />
              These days, I specialize in frontend architecture, design systems, and building
              high-performing single-page and progressive web applications using TypeScript,
              React, and Vue. I also work with AI-assisted development and will attend a
              frontend architect with AI training in Munich. I enjoy contributing to open-source
              software and extending the JavaScript ecosystem with useful libraries and tools.
              I stay up to date with the latest trends and technologies — but I don’t follow the
              mainstream blindly!
            </small>
          </em>
        </div>
      </section>
    </section>
  );
}
