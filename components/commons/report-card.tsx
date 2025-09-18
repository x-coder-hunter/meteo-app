import { useTheme } from '@/utils/theme/useTheme';
import * as Animatable from 'react-native-animatable';
import Column from '../builders/Column';
import Picture from '../builders/Picture';
import Row from '../builders/Row';
import Texte from '../builders/Texte';

export default function ReportCard({ data }: { data: ReportType }) {
    const { colors } = useTheme();

    return (
        <Animatable.View animation="bounceIn">
            <Column padding={15} width={200} height={120} rounded={30} backgroundColor={data?.active ? colors.primary : colors.overlay} overflow="hidden" >
                <Row gap={15}>
                    <Picture image={require("../../assets/images/png1.png")} width={80} height={80} />
                    <Column alignHorizontal="center" alignVertical="center">
                        <Texte fontFamily="Light" fontSize={20} textAlign="center">{data?.hour}</Texte>
                        <Texte fontFamily="Light" fontSize={20} textAlign="center">{data?.temp}°</Texte>
                    </Column>
                </Row>
            </Column>
        </Animatable.View>
    )
}


export type ReportType = {
    hour: string;
    temp: number;
    wind: number;
    humidity: number;
    icon: string;
    active?: boolean
}
export const reports: ReportType[] = [
    { hour: "13.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: true, },
    { hour: "14.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
    { hour: "15.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
    { hour: "16.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
    { hour: "17.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
    { hour: "18.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
    { hour: "19.00", temp: 23, wind: 12, humidity: 50, icon: "cloudy", active: false },
]