'use client';
import echarts from '@/plugins/echarts';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import ReactEcharts from 'echarts-for-react/lib';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

const TradingCharts = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  console.log('🚀 ~ file: TradingCharts.tsx:12 ~ TradingCharts ~ theme:', theme);
  //  console.log('🚀 ~ file: TradingCharts.tsx:8 ~ TradingCharts ~ theme:', theme);
  let base = +new Date(1988, 9, 3);
  const oneDay = 24 * 3600 * 1000;
  const data = [[base, Math.random() * 300]];
  for (let i = 1; i < 20000; i++) {
    const now = new Date((base += oneDay));
    data.push([+now, Math.round((Math.random() - 0.5) * 20 + data[i - 1][1])]);
  }
  /* console.log(JSON.stringify(data)); */
  const option = {
    grid: {
      left: '2%',
      right: '2%',
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      position: function (pt: any) {
        return [pt[0], '10%'];
      }
    },
    title: {
      left: 'center',
      text: t('swap.price'),
      textStyle: {
        //   color: theme.palette.info.light,
        fontWeight: 'lighter'
      }
    },
    xAxis: {
      type: 'time',
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      boundaryGap: [0, '100%'],
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      }
    },
    dataZoom: [
      {
        type: 'inside',
        start: 0,
        end: 20
      },
      {
        start: 0,
        end: 20
      }
    ],
    series: [
      {
        name: 'Fake Data',
        type: 'line',
        smooth: true,
        symbol: 'none',
        areaStyle: {},
        data: data
      }
    ]
  };
  return (
    <Box mb={5} height={400}>
      <ReactEcharts echarts={echarts} option={option} notMerge={true} lazyUpdate={true} style={{ height: '100%' }} />
    </Box>
  );
};
export default memo(TradingCharts);
