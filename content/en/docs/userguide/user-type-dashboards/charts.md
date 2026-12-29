---
title: "Configure a chart or a map"
linkTitle: "Charts and maps"
description: "Compare the 14 graph choices, build a bar chart and understand which cases can appear on the map."
date: 2026-12-29
lastmod: 2026-12-29
last_reviewed: "2026-12-29"
tags: ["User type dashboards","Reports","Dashboards"]
preview_image: "chart.png"
weight: 7
group: 1
---

## Chart {#chart}

To answer “Which departments reported the most messages?”, choose **Chart → Add → Bar → Select Graph Type**. The editor changes with the graph type.

1. Name the component *Messages by department*. Use the chart title and subtitle to explain the period or unit. Choose a title bar color.
2. Choose **Messages** as the entity. For this comparison, choose **Message Department** under **Filter Departments By**. Choose **Case Handler Department** when the question concerns the team handling the work.
3. Expand **Group by options**. Group by department, count the records and choose the order. Under **Filters**, set the period and any other criteria you want to compare.
4. Adjust orientation, axis labels and data labels. Use a legend for different series. Turn on **Enable clickthrough** if readers should be able to open the details behind a bar.
5. Check the preview and choose **Save configuration**. Compare one bar with a case list using the same period, department and filters.

![Bar chart editor with the entity, legend, clickthrough and preview](chart-dialog.png "The preview changes as you set the criteria. If it stays empty, try a wider period before adding more filters.")

## Which graph type answers the question? {#types}

![Graph picker with Bar and specialized reports](chart.png "Search by name or use the category buttons. Some report names are long.")

| Graph | Use it to answer |
| --- | --- |
| Bar | How do counts compare between groups? |
| Cycle and Lead Time | How long does work take once started, compared with total elapsed time? |
| By Case Status Group | How much work is in each broad stage? |
| By Case Status | Which individual status has the most cases? |
| Created vs Completed | Are we finishing as many cases as we receive? |
| By Time Spend Percentiles Case Status Group Query | How long do typical and slower cases spend in a stage? |
| By Time Spend Percentiles Case Status Query | Which specific status accounts for long waits? |
| Cumulative Department Count | How do running totals of cases compare by department? |
| Cumulative Department Cost | How do recorded costs accumulate across departments? |
| Category Groups Matrix Counts | Which combinations of category groups have the most records? |
| Category Clustering | Which categories tend to occur together? |
| Case Processing Time Box Plot | How wide is the spread of processing times each month? |
| Case Processing Time Trend | Do the monthly median and mean time to close move together? |
| Case Processing Time Scatter Plot | Which individual closed cases took unusually long? |

For processing time, compare registration with closure. A few very long cases can raise the mean while the median barely changes. Use the scatter plot to investigate those cases.

## Map {#map}

Select **Map**, name it *Reported hazards* and choose **Registered on** for reporting dates or **Incident on** for when events happened. Choose the period and add a text filter if needed. Save and open a marker to see details.

![Map settings with the date field, period and Add filter](locations.png "A late report can fall in different periods depending on which date field you choose.")

The saved map uses date and text criteria. It displays up to 150 valid locations. A case without valid coordinates cannot appear. Narrow the period if you need to locate a particular incident.
