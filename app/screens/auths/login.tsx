import Column from '@/components/builders/Column';
import OnPressed from '@/components/builders/OnPressed';
import Picture from '@/components/builders/Picture';
import Row from '@/components/builders/Row';
import Scroll from '@/components/builders/Scroll';
import Spacer from '@/components/builders/Spacer';
import Texte from '@/components/builders/Texte';
import { useTheme } from '@/utils/theme/useTheme';
import { router } from 'expo-router';
import { TextInput } from 'react-native';

export default function Login() {
    const { colors, theme } = useTheme();


    return (
        <Column flex theme>
            <Scroll flexGrow={1} theme padding={20} alignVertical="flex-end">
                <Column gap={50}>
                    <Column alignHorizontal="center" gap={20}>
                        <Picture image={theme === "dark" ? require("../../../assets/images/png1.png") : require("../../../assets/images/meteolight.png")} width={150} height={150} />
                        <Column alignHorizontal="center">
                            <Texte fontFamily="SemiBold" fontSize={30} textAlign="center">Météo Mali</Texte>
                            <Texte fontFamily="Light" fontSize={12} textAlign="center"  >Connexion</Texte>
                            <Texte fontFamily="Light" fontSize={15} textAlign="center" >Recevez les dernières prévisions météo précises et locales pour toutes les régions du Mali.</Texte>
                        </Column>
                    </Column>

                    <Column gap={20}>
                        <Column>
                            <Texte>Numéro de téléphone</Texte>
                            <TextInput
                                placeholder='Entrer votre numéro de téléphone'
                                placeholderTextColor={colors.placeholder}
                                style={{ borderBottomWidth: 1, borderBottomColor: "#ccc", height: 45, flex: 1, borderRadius: 5, borderWidth: 0.5, borderColor: colors.placeholder, paddingLeft: 10 }}
                            />
                        </Column>
                        <Column>
                            <Texte>Mot de passe</Texte>
                            <TextInput
                                placeholder='Entrer votre mot de passe'
                                placeholderTextColor={colors.placeholder}
                                style={{ borderBottomWidth: 1, borderBottomColor: "#ccc", height: 45, flex: 1, borderRadius: 5, borderWidth: 0.5, borderColor: colors.placeholder, paddingLeft: 10 }}
                            />
                        </Column>
                        <Column>
                            <OnPressed onPress={() => router.navigate("/")} padding={15} rounded={5} alignHorizontal="center" alignVertical="center" backgroundColor={colors.primary}>
                                <Texte fontFamily="Black">Se connecter</Texte>
                            </OnPressed>
                            <OnPressed onPress={() => router.push("/screens/auths/forgot")} padding={15} rounded={5} alignHorizontal="center" alignVertical="center">
                                <Texte color={colors.primary}>Mot de passe oublé ?</Texte>
                            </OnPressed>
                        </Column>
                    </Column>

                    <Row gap={5} alignHorizontal="center">
                        <Texte>Vous n'avez pas de compte ?</Texte>
                        <OnPressed onPress={() => router.navigate("/screens/auths/register")}>
                            <Texte fontFamily="SemiBold" color={colors.primary}>S'inscrire</Texte>
                        </OnPressed>
                    </Row>
                </Column>
                <Spacer space={20} />
            </Scroll>
        </Column>
    )
}