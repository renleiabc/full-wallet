import {
  BarChart,
  CustomChart,
  EffectScatterChart,
  LineChart,
  LinesChart,
  MapChart,
  PieChart,
  ScatterChart
} from 'echarts/charts';
import {
  DatasetComponent,
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  PolarComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  TransformComponent,
  VisualMapComponent
} from 'echarts/components';
import * as echarts from 'echarts/core';
// import { Lines3DChart } from 'echarts-gl/charts';
// import { Geo3DComponent } from 'echarts-gl/components';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';
echarts.use([
  ToolboxComponent,
  VisualMapComponent,
  MapChart,
  PieChart,
  DataZoomComponent,
  LinesChart,
  // Lines3DChart,
  // Geo3DComponent,
  ScatterChart,
  EffectScatterChart,
  CustomChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LegendComponent,
  BarChart,
  LineChart,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
  GraphicComponent,
  PolarComponent
]);

export default echarts;
