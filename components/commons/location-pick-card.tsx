import { useTheme } from '@/utils/theme/useTheme';
import Column from '../builders/Column';
import Picture from '../builders/Picture';
import Row from '../builders/Row';
import Texte from '../builders/Texte';

export default function LocationPickCard({ data }: { data: PickLocationItemsDatasProps }) {
    const { colors } = useTheme();

    return (
        <Column alignVertical="space-around" padding={20} height={160} rounded={30} backgroundColor={data?.active ? colors.primary : colors.overlay}>
            <Row gap={0} alignHorizontal="space-between" >
                <Column gap={5}>
                    <Row gap={10} alignVertical="center" alignHorizontal="space-between" width={"full"}>
                        <Texte fontFamily="Medium" fontSize={24}>{data?.temp}°</Texte>
                        <Picture image={data?.image} size={data?.weather && data?.weather?.length > 10 ? 60 : 60} />
                    </Row>
                    <Texte fontFamily="Light" fontSize={14} opacity={0.7}>{data?.weather}</Texte>
                </Column>
                <Column >

                </Column>
            </Row>
            <Texte fontFamily="Light" fontSize={18}>{data?.location}</Texte>
        </Column>
    )
}

export type PickLocationItemsDatasProps = {
    id: number,
    location: string,
    temp: string,
    image: any,
    weather: string,
    active: boolean
}

export const picklocationitems: PickLocationItemsDatasProps[] = [
    {
        id: 1,
        location: "Bamako",
        temp: "34",
        image: require("../../assets/images/meteo0.png"),
        weather: "Ensoleillé",
        active: true
    },
    {
        id: 2,
        location: "Sikasso",
        temp: "29",
        image: require("../../assets/images/meteo2.png"),
        weather: "Nuageux",
        active: false
    },
    {
        id: 3,
        location: "Kayes",
        temp: "41",
        image: require("../../assets/images/meteo0.png"),
        weather: "Canicule",
        active: false
    },
    {
        id: 4,
        location: "Ségou",
        temp: "32",
        image: require("../../assets/images/png1.png"),
        weather: "Partiellement nuageux",
        active: false
    },
    {
        id: 5,
        location: "Mopti",
        temp: "36",
        image: require("../../assets/images/meteo2.png"),
        weather: "Venteux",
        active: false
    },
    {
        id: 6,
        location: "Gao",
        temp: "39",
        image: require("../../assets/images/meteo0.png"),
        weather: "Chaleur extrême",
        active: false
    },
    {
        id: 7,
        location: "Tombouctou",
        temp: "38",
        image: require("../../assets/images/png1.png"),
        weather: "Sableux",
        active: false
    },
    {
        id: 8,
        location: "Kidal",
        temp: "37",
        image: require("../../assets/images/meteo0.png"),
        weather: "Sec",
        active: false
    },
    {
        id: 9,
        location: "Koulikoro",
        temp: "31",
        image: require("../../assets/images/meteo2.png"),
        weather: "Éclaircies",
        active: false
    },
    {
        id: 10,
        location: "San",
        temp: "30",
        image: require("../../assets/images/png1.png"),
        weather: "Pluie fine",
        active: false
    }
];


