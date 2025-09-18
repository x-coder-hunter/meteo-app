import { useTheme } from '@/utils/theme/useTheme';
import Column from '../builders/Column';
import Picture from '../builders/Picture';
import Row from '../builders/Row';
import Texte from '../builders/Texte';

export default function FullWidthReportCard({ data }: { data: FullWidthReportType }) {
    const { colors } = useTheme();

    return (
        <Column width={"full"} backgroundColor={colors.overlay} padding={15} rounded={30} overflow="hidden">
            <Row width={"full"} alignHorizontal="space-between" alignVertical="center">
                <Column >
                    <Texte fontFamily="Light" fontSize={20}>{data?.day}</Texte>
                    <Texte fontFamily="Light" fontSize={16}>{data?.date}</Texte>
                </Column>
                <Column>
                    <Texte fontFamily="Light" fontSize={35}>{data?.temp}°</Texte>
                </Column>
                <Column>
                    <Picture image={data?.image} width={80} height={80} />
                </Column>
            </Row>
        </Column>
    )
}

export type FullWidthReportType = {
    day: string,
    date: string,
    temp: string,
    image: any
}

export const fullwidthreports = [
    {
        day: "Vendredi",
        date: "12 Juin",
        temp: "32",
        image: require("../../assets/images/png1.png")
    },
    {
        day: "Samedi",
        date: "13 Juin",
        temp: "32",
        image: require("../../assets/images/meteo0.png")
    },
    {
        day: "Dimanche",
        date: "14 Juin",
        temp: "32",
        image: require("../../assets/images/meteo2.png")
    },
    {
        day: "Lundi",
        date: "15 Juin",
        temp: "32",
        image: require("../../assets/images/png1.png")
    },
    {
        day: "Mardi",
        date: "16 Juin",
        temp: "32",
        image: require("../../assets/images/png1.png")
    },
    {
        day: "Mercredi",
        date: "17 Juin",
        temp: "32",
        image: require("../../assets/images/png1.png")
    },
    {
        day: "Jeudi",
        date: "18 Juin",
        temp: "32",
        image: require("../../assets/images/png1.png")
    },
]