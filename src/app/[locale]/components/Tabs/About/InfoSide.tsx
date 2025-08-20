import Image, { StaticImageData } from 'next/image';
import Button from '../../Button';
import Download from '../../icons/Download';
import { useTheme } from '../../../hooks/useTheme';
import useScreen from '../../../hooks/useScreen';

interface InfoItem {
    icon?: StaticImageData;
    label?: string;
    value?: string;
}

interface InfoSideProps { infoItems?: InfoItem[]; }

export default function InfoSide({ infoItems = [] }: InfoSideProps) {

    const { theme } = useTheme();
    const isSmallScreen = useScreen(412, 'max');

    return (
        <div className="bg-reverse text-primary rounded-xl p-6 lg:p-10 my-12 lg:my-12 lg:mt-14">
            {infoItems.map((item, index) => {
                if (!item.icon && !item.label && !item.value) return null;

                return (
                    <div
                        key={index}
                        className={`flex items-center gap-5 border-b-2 pb-3 mb-3 ${theme === 'light' ? 'border-primary/40' : 'border-primary/20'
                            }`}
                    >
                        {item.icon && (<div><Image src={item.icon} alt="Icon" width={40} /></div>
                        )}
                        <div>
                            {item.label && <p>{item.label}</p>}
                            {item.value && <h2 className={`${item.label === 'Email' ? isSmallScreen ? 'text-xs' : 'text-md' : ''}`}>{item.value}</h2>}
                        </div>
                    </div>
                );
            })}

            <Button name="Download Resume"
                icon={<Download />}
                href=""
                useOptions={true}
                className="mt-10 !rounded-4xl bg-primary text-reverse hover:border-2 border-primary"
                smaller={true}
            />
        </div>
    );
}
