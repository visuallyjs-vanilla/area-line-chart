

import BasicLineConfig from "./configs/basic-line"
import LineWithSplineConfig from "./configs/line-with-spline"
import AreaRangeConfig from "./configs/area-range"
import BasicAreaConfig from "./configs/basic-area"
import LineRangeConfig from "./configs/line-range"
import LineRangeInvertedConfig from "./configs/line-range-inverted"
import AreaRangeInvertedConfig from "./configs/area-range-inverted"
import LineInvertedConfig from "./configs/line-inverted"
import AreaInvertedConfig from "./configs/area-inverted"

export const chartOptions = [
    BasicLineConfig,
    LineWithSplineConfig,
    BasicAreaConfig,
    AreaRangeConfig,
    LineRangeConfig,
    LineRangeInvertedConfig,
    AreaRangeInvertedConfig,
    LineInvertedConfig,
    AreaInvertedConfig
]

export const charts = [
    {
        desc:"Line chart, multiple series",
        kind: "LineChart", options: BasicLineConfig,
        options:BasicLineConfig
    },
    {
        desc:"Line chart with spline",
        kind: "LineChart", options: LineWithSplineConfig,
        options:LineWithSplineConfig
    },
    {
        desc:"Basic area chart",
        kind: "AreaChart", options: BasicAreaConfig,
        options:BasicAreaConfig
    },
    {
        desc:"Area range chart",
        kind: "AreaChart", options: AreaRangeConfig,
        options:AreaRangeConfig
    },
    {
        desc:"Line range chart",
        kind: "LineChart", options: LineRangeConfig,
        options:LineRangeConfig
    },
    {
        desc:"Line range chart, inverted",
        kind: "LineChart", options: LineRangeInvertedConfig,
        options:LineRangeInvertedConfig
    },
    {
        desc:"Area range chart, inverted",
        kind: "AreaChart", options: AreaRangeInvertedConfig,
        options:AreaRangeInvertedConfig
    },
    {
        desc:"Line chart, inverted",
        kind: "LineChart", options: LineInvertedConfig,
        options:LineInvertedConfig
    },
    {
        desc:"Area chart, inverted",
        kind: "AreaChart", options: AreaInvertedConfig,
        options:AreaInvertedConfig
    }
]
