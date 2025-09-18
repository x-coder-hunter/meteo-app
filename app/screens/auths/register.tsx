import Column from '@/components/builders/Column';
import OnPressed from '@/components/builders/OnPressed';
import Picture from '@/components/builders/Picture';
import Row from '@/components/builders/Row';
import Scroll from '@/components/builders/Scroll';
import Selectbox from '@/components/builders/Selectbox';
import Spacer from '@/components/builders/Spacer';
import Texte from '@/components/builders/Texte';
import { useTheme } from '@/utils/theme/useTheme';
import { router } from 'expo-router';
import { TextInput } from 'react-native';

export default function Register() {
    const { colors, theme } = useTheme();


    return (
        <Column flex theme>
            <Scroll flexGrow={1} theme padding={20} alignVertical="flex-end">
                <Spacer space={20} />
                <Column gap={50}>
                    <Column alignHorizontal="center" gap={20}>
                        <Picture image={theme === "dark" ? require("../../../assets/images/png1.png") : require("../../../assets/images/meteolight.png")} width={150} height={150} />
                        <Column alignHorizontal="center">
                            <Texte fontFamily="SemiBold" fontSize={30} textAlign="center">Météo Mali</Texte>
                            <Texte fontFamily="Light" fontSize={12} textAlign="center"  >Créer un compte</Texte>
                            <Texte fontFamily="Light" fontSize={15} textAlign="center" >Recevez les dernières prévisions météo précises et locales pour toutes les régions du Mali.</Texte>
                        </Column>
                        {/* <Texte fontFamily="Black" fontSize={32} textAlign="center" color={colors.placeholder} opacity={0.4}>Créer un compte</Texte> */}
                    </Column>

                    <Column gap={20}>
                        <Column>
                            <Texte>Nom complet</Texte>
                            <TextInput
                                placeholder='Entrer votre nom complet'
                                placeholderTextColor={colors.placeholder}
                                style={{ borderBottomWidth: 1, borderBottomColor: "#ccc", height: 45, flex: 1, borderRadius: 5, borderWidth: 0.5, borderColor: colors.placeholder, paddingLeft: 10, color: colors.text }}
                            />
                        </Column>

                        <Column>
                            <Texte>Numéro de téléphone</Texte>
                            <TextInput
                                placeholder='Entrer votre numéro de téléphone'
                                placeholderTextColor={colors.placeholder}
                                style={{ borderBottomWidth: 1, borderBottomColor: "#ccc", height: 45, flex: 1, borderRadius: 5, borderWidth: 0.5, borderColor: colors.placeholder, paddingLeft: 10, color: colors.text }}
                            />
                        </Column>

                        <Column>
                            <Texte>Mot de passe</Texte>
                            <TextInput
                                placeholder='Entrer votre mot de passe'
                                placeholderTextColor={colors.placeholder}
                                style={{ borderBottomWidth: 1, borderBottomColor: "#ccc", height: 45, flex: 1, borderRadius: 5, borderWidth: 0.5, borderColor: colors.placeholder, paddingLeft: 10, color: colors.text }}
                            />
                        </Column>

                        <Column>
                            <Texte>Activité</Texte>
                            <Selectbox
                                data={professions?.map((profession: Profession) => ({ label: profession.name, value: profession.id, ...profession }))}
                                onSelect={(item) => console.log(item)}
                                placeholder="Sélectionnez votre activité"
                                borderColor={colors.placeholder}
                                borderWidth={theme === "dark" ? 1 : 0.3}
                                colors={{ itemText: colors.text, selectedItemBackground: colors.transparent, searchPlaceholder: colors.placeholder, searchText: colors.text, checkIcon: colors.primary, modalOverlay: theme === "dark" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)", }}
                            />
                        </Column>

                        <OnPressed onPress={() => router.navigate("/")} padding={15} rounded={5} alignHorizontal="center" alignVertical="center" backgroundColor={colors.primary}>
                            <Texte fontFamily="SemiBold" color={colors.text}>S'inscrire</Texte>
                        </OnPressed>
                    </Column>

                    <Row gap={5} alignHorizontal="center">
                        <Texte>Vous avez déjà un compte ?</Texte>
                        <OnPressed onPress={() => router.navigate("/screens/auths/login")}>
                            <Texte fontFamily="SemiBold" color={colors.primary}>Se connecter</Texte>
                        </OnPressed>
                    </Row>
                </Column>
                <Spacer space={20} />
            </Scroll>
        </Column>
    )
}









type Profession = {
    id: number;
    name: string;
    description: string;
    category: 'Agriculture' | 'Éducation' | 'Santé' | 'Transport' | 'Commerce' | 'Artisanat' | 'Fonction publique' | 'BTP' | 'Autre';
};


const professions: Profession[] = [
    {
        id: 1,
        name: "Visiteur Anonyme(Public général)",
        description: "Cultive les champs pour produire du mil, du maïs, du riz et d'autres céréales.",
        category: "Agriculture"
    },
    {
        id: 2,
        name: "Agriculteur",
        description: "S'occupe de l’élevage du bétail, notamment les bovins, ovins et caprins.",
        category: "Agriculture"
    },
    {
        id: 3,
        name: "Pêcheur",
        description: "Assure l’éducation dans les écoles primaires, secondaires ou supérieures.",
        category: "Éducation"
    },
    {
        id: 4,
        name: "Transporteur(routier ou aérien)",
        description: "Diagnostique et soigne les patients dans les centres de santé ou hôpitaux.",
        category: "Santé"
    },
    {
        id: 5,
        name: "Agent de la météo(Administrateur ou conseiller)",
        description: "Transporte des passagers dans les zones urbaines et rurales.",
        category: "Transport"
    },
    {
        id: 6,
        name: "Éleveur",
        description: "Vend des biens ou services dans les marchés ou boutiques.",
        category: "Commerce"
    },
    {
        id: 7,
        name: "Autorité locale / Maire / Commune(Rarement) ",
        description: "Produit des tissus traditionnels comme le bogolan à la main.",
        category: "Artisanat"
    },

];
