import Clip from './Clip';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

export default function Faces() {
  const { t } = useLanguage();
  const { videos } = useContent().content;
  return (
    <section id="faces" className="bg-lilac py-20 lg:py-32">
      <div className="wrap faces">
        <div className="faces-text">
          <h2 className="title">{t.faces.title}</h2>
          <p className="mt-5 text-[18px] lg:text-[21px]">{t.faces.text}</p>
        </div>
        {videos.faces && <Clip key={videos.faces} src={videos.faces} poster={videos.facesPoster} width={640} height={1138} className="faces-main" />}
        {videos.look && <Clip key={videos.look} src={videos.look} poster={videos.lookPoster} width={360} height={474} className="faces-look" />}
      </div>
    </section>
  );
}
