import { useTheme } from '@/utils/theme/useTheme';
import { MaterialIcons } from '@expo/vector-icons';
import { ColorValue } from 'react-native';
import Column from '../builders/Column';
import Picture from '../builders/Picture';
import Row from '../builders/Row';
import Texte from '../builders/Texte';


const getAqiColor = (aqiValue: number): ColorValue => {
    switch (aqiValue) {
        case 1: return '#50C878';
        case 2: return '#FFD700';
        case 3: return '#FFA500';
        case 4: return '#FF4500';
        case 5: return '#8A2BE2';
        default: return '#D3D3D3';
    }
};

const getAqiIcon = (aqiValue: number) => {
    switch (aqiValue) {
        case 1: return <MaterialIcons name="sentiment-very-satisfied" size={60} color={getAqiColor(aqiValue)} />;
        case 2: return <MaterialIcons name="sentiment-satisfied" size={60} color={getAqiColor(aqiValue)} />;
        case 3: return <MaterialIcons name="sentiment-neutral" size={60} color={getAqiColor(aqiValue)} />;
        case 4: return <MaterialIcons name="sentiment-dissatisfied" size={60} color={getAqiColor(aqiValue)} />;
        case 5: return <MaterialIcons name="sentiment-very-dissatisfied" size={60} color={getAqiColor(aqiValue)} />;
        default: return <MaterialIcons name="help-outline" size={60} color={getAqiColor(aqiValue)} />;
    }
};


const getAqiDescription = (aqiValue: number) => {
    switch (aqiValue) {
        case 1: return 'Bonne';
        case 2: return 'Passable';
        case 3: return 'Modérée';
        case 4: return 'Mauvaise';
        case 5: return 'Très mauvaise';
        default: return 'Inconnu';
    }
};


export default function WindReportCard({ data }: { data: ReportType }) {
    const { colors } = useTheme();

    return (
        <Column padding={15} width={180} height={150} rounded={30} backgroundColor={data?.active ? colors.primary : colors.overlay} overflow="hidden" >
            <Row gap={15} alignVertical="flex-start" alignHorizontal="center">
                <Column gap={1} alignHorizontal="center" alignVertical="center" >
                    <Texte fontFamily='Light' fontSize={75} color={getAqiColor(data?.wind as number)}>{data?.wind}</Texte>
                    {/* <Column height={5} width={"100%"} backgroundColor={getAqiColor(data?.wind as number)} /> */}
                </Column>
                <Column alignHorizontal="center" alignVertical="center">
                    {/* {getAqiIcon(data?.wind as number)} */}
                    <Picture image={data?.image} width={60} height={60} />
                    <Texte fontFamily="Light" fontSize={20} textAlign="center">{data?.hour}</Texte>
                </Column>
            </Row>
            <Texte fontFamily="Light" fontSize={16} textAlign="center" color={getAqiColor(data?.wind as number)}>{getAqiDescription(data?.wind as number)}</Texte>
        </Column>
    )
}


export type ReportType = {
    hour: string;
    image: any;
    wind: number
    active?: boolean
}
export const windreports: ReportType[] = [
    { hour: "22.00", image: require("../../assets/images/wind1.png"), wind: 1, active: true, },
    { hour: "23.00", image: require("../../assets/images/wind2.png"), wind: 2, active: false },
    { hour: "00.00", image: require("../../assets/images/wind0.png"), wind: 4, active: false },
    { hour: "01.00", image: require("../../assets/images/wind2.png"), wind: 5, active: false },
    { hour: "02.00", image: require("../../assets/images/wind1.png"), wind: 3, active: false },
    { hour: "03.00", image: require("../../assets/images/wind0.png"), wind: 1, active: false },
    { hour: "04.00", image: require("../../assets/images/wind1.png"), wind: 5, active: false },
]