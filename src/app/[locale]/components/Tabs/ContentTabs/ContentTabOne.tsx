import CardContent from "../About/CardContent";
import Faq from "../About/Faq";
import useScreen from '../../../hooks/useScreen';

const cardData = [
  { title: "Web Development", description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium doloremque exercitationem." },
  { title: "UI/UX Design", description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum necessitatibus optio eligendi reiciendis voluptas?" },
  { title: "Digital Marketing", description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Omnis autem consequatur perspiciatis dolore corporis?" },
  { title: "App Development", description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos quos voluptatibus, provident rem ex aperiam?" },
];

export default function ContentTabOne() {

  function getCardBgClass(index: number) {  
  const pattern = ['bg-purple', 'bg-reverse', 'bg-reverse', 'bg-purple'];
  return pattern[index % pattern.length];
}

  const isMdUp = useScreen(768, 'min');

  return (
    <div>
      <div>
        <h1 className="text-4xl uppercase font-bold">About Me</h1>
        <p className="mt-5 mb-6 line-clamp-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae quia quibusdam magnam molestias ea doloribus maxime voluptates illo ducimus. Eum dignissimos deleniti eaque eveniet rem molestias rerum optio porro minima. Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae quia quibusdam magnam molestias ea doloribus maxime voluptates illo ducimus. Eum dignissimos deleniti.</p>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-5">What  i do!</h2>
        {!isMdUp && <Faq />}
        {isMdUp && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cardData.map((data, index) => (
              <CardContent
                key={index}
                title={data.title}
                description={data.description}
                className={`${getCardBgClass(index)}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}