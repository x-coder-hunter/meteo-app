import { useTheme } from "@/utils/theme/useTheme";
import Icon from "@expo/vector-icons/MaterialIcons";
import React, { useEffect, useState } from 'react';
import {
    ColorValue,
    FlatList,
    Keyboard,
    ListRenderItem,
    Modal,
    Pressable,
    StyleProp,
    StyleSheet,
    Text,
    TextInput,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

export type SelectBoxItem = {
    label: string;
    value: string | number;
    [key: string]: any;
};

interface SelectBoxColors {
    primary?: string;
    background?: string;
    text?: string;
    placeholder?: string;
    searchBackground?: string;
    searchText?: string;
    searchPlaceholder?: string;
    itemBackground?: string;
    itemText?: string;
    selectedItemBackground?: string;
    selectedItemText?: string;
    checkIcon?: string;
    modalBackground?: string;
    modalOverlay?: string;
    border?: string;
    buttonBackground?: string;
    buttonText?: string;
}

interface SelectBoxProps {
    data: SelectBoxItem[];
    placeholder?: string;
    searchPlaceholder?: string;
    multiSelect?: boolean;
    onSelect: (item: SelectBoxItem | SelectBoxItem[]) => void;
    selectedItems?: SelectBoxItem[];
    labelField?: string;
    valueField?: string;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    colors?: SelectBoxColors;
    searchInputStyle?: StyleProp<TextStyle>;
    itemTextStyle?: StyleProp<TextStyle>;
    selectedItemStyle?: StyleProp<ViewStyle>;
    modalStyle?: StyleProp<ViewStyle>;
    selectboxStyle?: StyleProp<ViewStyle>;
    maxHeight?: number | string;
    iconSize?: number;
    borderRadius?: number;
    borderWidth?: number;
    borderColor?: ColorValue;
}

const Selectbox: React.FC<SelectBoxProps> = ({
    data = [],
    placeholder = "Sélectionnez...",
    searchPlaceholder = "Rechercher...",
    multiSelect = false,
    onSelect,
    selectedItems = [],
    labelField = "label",
    valueField = "value",
    style,
    textStyle,
    colors = {},
    searchInputStyle,
    itemTextStyle,
    selectedItemStyle,
    selectboxStyle,
    modalStyle,
    maxHeight = '70%',
    iconSize = 24,
    borderRadius = 8,
    borderWidth = 1,
    borderColor,
}) => {
    const { colors: themeColors } = useTheme();

    // Couleurs par défaut avec surcharge des couleurs personnalisées
    const defaultColors = {
        primary: themeColors?.primary || '#007AFF',
        background: themeColors?.background || '#FFFFFF',
        text: themeColors?.text || '#000000',
        placeholder: themeColors?.placeholder || '#999999',
        searchBackground: themeColors?.background || '#FFFFFF',
        searchText: themeColors?.text || '#000000',
        searchPlaceholder: themeColors?.secondaryText || '#999999',
        itemBackground: themeColors?.background || '#FFFFFF',
        itemText: themeColors?.text || '#000000',
        selectedItemBackground: '#F0F8FF',
        selectedItemText: themeColors?.text || '#000000',
        checkIcon: themeColors?.primary || '#007AFF',
        modalBackground: themeColors?.background || '#FFFFFF',
        modalOverlay: 'rgba(0,0,0,0.5)',
        border: themeColors?.border || '#CCCCCC',
        buttonBackground: '#007AFF',
        buttonText: themeColors?.background || '#FFFFFF',
        placeholderColor: themeColors?.placeholder || '#999999',
        ...colors,
    };

    const [isVisible, setIsVisible] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState<SelectBoxItem[]>(data);
    const [selectedValues, setSelectedValues] = useState<SelectBoxItem[]>(selectedItems);

    // useEffect(() => {
    //     if (selectedItems)
    //         setSelectedValues(selectedItems);
    // }, [selectedItems]);

    useEffect(() => {
        setFilteredDataBasedOnSearch();
    }, [searchText, data]);

    const setFilteredDataBasedOnSearch = () => {
        if (searchText.trim() === "") {
            setFilteredData(data);
        } else {
            const filtered = data.filter(item =>
                String(item[labelField]).toLowerCase().includes(searchText.toLowerCase())
            );
            setFilteredData(filtered);
        }
    };

    const toggleSelection = (item: SelectBoxItem) => {
        if (multiSelect) {
            const index = selectedValues.findIndex(
                val => val[valueField] === item[valueField]
            );

            let newSelectedValues = [...selectedValues];
            if (index > -1) {
                newSelectedValues.splice(index, 1);
            } else {
                newSelectedValues.push(item);
            }

            setSelectedValues(newSelectedValues);
            onSelect(newSelectedValues);
        } else {
            setSelectedValues([item]);
            onSelect(item);
            setIsVisible(false);
        }
    };

    const isItemSelected = (item: SelectBoxItem) => {
        return selectedValues.some(
            val => val[valueField] === item[valueField]
        );
    };

    const renderItem: ListRenderItem<SelectBoxItem> = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.item,
                {
                    backgroundColor: defaultColors.itemBackground,
                    borderBottomColor: defaultColors.border,
                },
                isItemSelected(item) && [
                    { backgroundColor: defaultColors.selectedItemBackground },
                    selectedItemStyle
                ]
            ]}
            onPress={() => toggleSelection(item)}
        >
            <Text style={[
                styles.itemText,
                { color: defaultColors.itemText },
                itemTextStyle,
                isItemSelected(item) && { color: defaultColors.selectedItemText }
            ]}>
                {String(item[labelField])}
            </Text>
            {isItemSelected(item) && (
                <Icon name="check" size={iconSize} color={defaultColors.checkIcon} />
            )}
        </TouchableOpacity>
    );

    const getSelectedItemsLabel = (): string => {
        if (selectedValues.length === 0) return placeholder;

        if (multiSelect) {
            if (selectedValues.length > 2) {
                return `${selectedValues.length} éléments sélectionnés`;
            }
            return selectedValues.map(item => item[labelField]).join(", ");
        } else {
            return selectedValues[0][labelField];
        }
    };

    return (
        <View style={[styles.container, style]}>
            <Pressable
                style={[styles.selectBox, { backgroundColor: defaultColors.background, borderColor: borderColor || defaultColors.border, borderRadius, borderWidth, }, selectboxStyle]}
                onPress={() => { Keyboard.dismiss(); setIsVisible(true); }}
            >
                <Text
                    style={[styles.selectedText, { color: getSelectedItemsLabel() !== "" ? defaultColors.text : defaultColors.placeholderColor }, textStyle, selectedValues.length === 0 && { color: defaultColors.placeholder }]}
                    numberOfLines={1}
                >
                    {getSelectedItemsLabel()}
                </Text>
                <Icon
                    name={isVisible ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                    size={iconSize}
                    color={defaultColors.text}
                />
            </Pressable>

            <Modal visible={isVisible} transparent animationType="slide" onRequestClose={() => setIsVisible(false)} >
                <View style={[styles.modalOverlay, { backgroundColor: defaultColors.modalOverlay }]}>
                    <View style={[styles.modalContent, { backgroundColor: defaultColors.modalBackground, borderRadius, maxHeight: maxHeight as number, overflow: "hidden" }, modalStyle]}>
                        <View style={[styles.searchContainer, { backgroundColor: defaultColors.searchBackground, borderBottomColor: defaultColors.border }]}>
                            <TextInput
                                style={[styles.searchInput, { color: defaultColors.searchText, backgroundColor: defaultColors.searchBackground }, searchInputStyle]}
                                placeholder={searchPlaceholder}
                                placeholderTextColor={defaultColors.searchPlaceholder}
                                value={searchText}
                                onChangeText={setSearchText}
                                autoFocus
                            />
                            <TouchableOpacity style={styles.closeButton} onPress={() => setIsVisible(false)}><Icon name="close" size={iconSize} color={defaultColors.text} /></TouchableOpacity>
                        </View>

                        <FlatList
                            data={filteredData}
                            renderItem={renderItem}
                            keyExtractor={(item) => String(item[valueField])}
                            keyboardShouldPersistTaps="handled"
                        />

                        {multiSelect && (
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={[
                                    styles.confirmButton,
                                    {
                                        backgroundColor: defaultColors.buttonBackground,
                                        borderBottomLeftRadius: borderRadius,
                                        borderBottomRightRadius: borderRadius
                                    }
                                ]}
                                onPress={() => setIsVisible(false)}
                            >
                                <Text style={[
                                    styles.confirmButtonText,
                                    { color: defaultColors.buttonText }
                                ]}>
                                    Valider
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        marginTop: 0
    },
    selectBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12, backgroundColor: "red"
    },
    selectedText: {
        flex: 1,
        fontSize: 16,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center', borderWidth: 1
    },
    modalContent: {
        margin: 20,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    searchInput: {
        flex: 1,
        padding: 8,
        fontSize: 16,
    },
    closeButton: {
        padding: 8,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        borderBottomWidth: 1,
    },
    itemText: {
        fontSize: 16,
    },
    confirmButton: {
        padding: 15,
        alignItems: 'center',
    },
    confirmButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Selectbox;