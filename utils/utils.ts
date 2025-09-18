
export class Utils {
    static formatDate(inputDate: Date): string {
        const date = inputDate ?? new Date(); // utilise la date passée, sinon la date actuelle

        const jour = date.getDate();
        const mois = [
            'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
        ];
        const moisEnLettres = mois[date.getMonth()];
        const annee = date.getFullYear();

        return `${jour} ${moisEnLettres}, ${annee}`;
    }

}