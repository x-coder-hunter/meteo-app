import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const WeatherChart = ({ data, type, threshold, style }: any) => {
    // Chart configuration
    const chartConfig = {
        backgroundColor: '#ffffff',
        backgroundGradientFrom: '#ffffff',
        backgroundGradientTo: '#ffffff',
        decimalPlaces: 1,
        color: (opacity = 1) => {
            switch (type) {
                case 'heavyRain': return `rgba(52, 152, 219, ${opacity})`;
                case 'extremeHeat': return `rgba(231, 76, 60, ${opacity})`;
                case 'strongWinds': return `rgba(46, 204, 113, ${opacity})`;
                default: return `rgba(155, 89, 182, ${opacity})`;
            }
        },
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        style: {
            borderRadius: 16,
        },
        propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#fff',
        },
        fillShadowGradientOpacity: 0.3,
    };

    // Prepare chart data
    const chartData = {
        labels: data.map(item => item.hour),
        datasets: [
            {
                data: data.map(item => item.value),
                color: (opacity = 1) => chartConfig.color(opacity),
                strokeWidth: 2,
            },
            {
                data: Array(data.length).fill(threshold),
                withDots: false,
                color: () => 'rgba(231, 76, 60, 0.3)',
                strokeWidth: 1,
            }
        ],
    };

    // Get unit for current alert type
    const getUnit = () => {
        switch (type) {
            case 'heavyRain': return 'mm/h';
            case 'extremeHeat': return '°C';
            case 'strongWinds': return 'km/h';
            default: return '';
        }
    };

    // Get icon for current alert type
    const getIcon = () => {
        switch (type) {
            case 'heavyRain': return 'weather-pouring';
            case 'extremeHeat': return 'weather-sunny';
            case 'strongWinds': return 'weather-windy';
            default: return 'weather-partly-cloudy';
        }
    };

    return (
        <View style={[styles.container, style]}>
            <View style={styles.header}>
                <MaterialCommunityIcons
                    name={getIcon()}
                    size={20}
                    color="#2c3e50"
                />
                <Text style={styles.title}>Prévisions sur 12 heures</Text>
                <Text style={styles.unit}>{getUnit()}</Text>
            </View>

            <LineChart
                data={chartData}
                width={Dimensions.get('window').width - 32}
                height={220}
                yAxisSuffix={` ${getUnit()}`}
                chartConfig={chartConfig}
                bezier
                style={styles.chartStyle}
                fromZero={type === 'heavyRain'}
            />

            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendColor, { backgroundColor: chartConfig.color(1) }]} />
                    <Text style={styles.legendText}>Valeurs actuelles</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendColor, { backgroundColor: 'rgba(231, 76, 60, 0.3)' }]} />
                    <Text style={styles.legendText}>Seuil d'alerte ({threshold}{getUnit()})</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    title: {
        marginLeft: 8,
        fontWeight: '600',
        color: '#2c3e50',
        fontSize: 14,
    },
    unit: {
        marginLeft: 'auto',
        color: '#7f8c8d',
        fontSize: 12,
    },
    chartStyle: {
        borderRadius: 8,
        marginVertical: 8,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 12,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendColor: {
        width: 12,
        height: 12,
        borderRadius: 2,
        marginRight: 6,
    },
    legendText: {
        fontSize: 12,
        color: '#7f8c8d',
    },
});

export default WeatherChart;