var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Jacquevillesp_1 = new ol.format.GeoJSON();
var features_Jacquevillesp_1 = format_Jacquevillesp_1.readFeatures(json_Jacquevillesp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jacquevillesp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jacquevillesp_1.addFeatures(features_Jacquevillesp_1);
var lyr_Jacquevillesp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jacquevillesp_1, 
                style: style_Jacquevillesp_1,
                popuplayertitle: 'Jacqueville sp',
                interactive: true,
                title: '<img src="styles/legend/Jacquevillesp_1.png" /> Jacqueville sp'
            });
var format_DYNAMIQUE2020_2 = new ol.format.GeoJSON();
var features_DYNAMIQUE2020_2 = format_DYNAMIQUE2020_2.readFeatures(json_DYNAMIQUE2020_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DYNAMIQUE2020_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DYNAMIQUE2020_2.addFeatures(features_DYNAMIQUE2020_2);
var lyr_DYNAMIQUE2020_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DYNAMIQUE2020_2, 
                style: style_DYNAMIQUE2020_2,
                popuplayertitle: 'DYNAMIQUE 2020 ',
                interactive: true,
                title: '<img src="styles/legend/DYNAMIQUE2020_2.png" /> DYNAMIQUE 2020 '
            });
var format_Dynamique2000_3 = new ol.format.GeoJSON();
var features_Dynamique2000_3 = format_Dynamique2000_3.readFeatures(json_Dynamique2000_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dynamique2000_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dynamique2000_3.addFeatures(features_Dynamique2000_3);
var lyr_Dynamique2000_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dynamique2000_3, 
                style: style_Dynamique2000_3,
                popuplayertitle: 'Dynamique 2000',
                interactive: true,
                title: '<img src="styles/legend/Dynamique2000_3.png" /> Dynamique 2000'
            });
var format_DYNAMIQUE1990_4 = new ol.format.GeoJSON();
var features_DYNAMIQUE1990_4 = format_DYNAMIQUE1990_4.readFeatures(json_DYNAMIQUE1990_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DYNAMIQUE1990_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DYNAMIQUE1990_4.addFeatures(features_DYNAMIQUE1990_4);
var lyr_DYNAMIQUE1990_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DYNAMIQUE1990_4, 
                style: style_DYNAMIQUE1990_4,
                popuplayertitle: 'DYNAMIQUE 1990',
                interactive: true,
                title: '<img src="styles/legend/DYNAMIQUE1990_4.png" /> DYNAMIQUE 1990'
            });
var format_COMMUNESCIV_5 = new ol.format.GeoJSON();
var features_COMMUNESCIV_5 = format_COMMUNESCIV_5.readFeatures(json_COMMUNESCIV_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMMUNESCIV_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMMUNESCIV_5.addFeatures(features_COMMUNESCIV_5);
var lyr_COMMUNESCIV_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMMUNESCIV_5, 
                style: style_COMMUNESCIV_5,
                popuplayertitle: 'COMMUNES CIV',
                interactive: true,
                title: '<img src="styles/legend/COMMUNESCIV_5.png" /> COMMUNES CIV'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Jacquevillesp_1.setVisible(true);lyr_DYNAMIQUE2020_2.setVisible(true);lyr_Dynamique2000_3.setVisible(true);lyr_DYNAMIQUE1990_4.setVisible(true);lyr_COMMUNESCIV_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Jacquevillesp_1,lyr_DYNAMIQUE2020_2,lyr_Dynamique2000_3,lyr_DYNAMIQUE1990_4,lyr_COMMUNESCIV_5];
lyr_Jacquevillesp_1.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM3_FR': 'ADM3_FR', 'ADM3_PCODE': 'ADM3_PCODE', 'ADM3_REF': 'ADM3_REF', 'ADM3ALT1FR': 'ADM3ALT1FR', 'ADM3ALT2FR': 'ADM3ALT2FR', 'ADM2_FR': 'ADM2_FR', 'ADM2_PCODE': 'ADM2_PCODE', 'ADM1_FR': 'ADM1_FR', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM0_FR': 'ADM0_FR', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', 'POPULATION': 'POPULATION', });
lyr_DYNAMIQUE2020_2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Superficie': 'Superficie', });
lyr_Dynamique2000_3.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'SUPERFICIE': 'SUPERFICIE', });
lyr_DYNAMIQUE1990_4.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'superficie': 'superficie', });
lyr_COMMUNESCIV_5.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM3_FR': 'ADM3_FR', 'ADM3_PCODE': 'ADM3_PCODE', 'ADM3_REF': 'ADM3_REF', 'ADM3ALT1FR': 'ADM3ALT1FR', 'ADM3ALT2FR': 'ADM3ALT2FR', 'ADM2_FR': 'ADM2_FR', 'ADM2_PCODE': 'ADM2_PCODE', 'ADM1_FR': 'ADM1_FR', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM0_FR': 'ADM0_FR', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', 'POPULATION': 'POPULATION', 'auxiliary_storage_labeling_show': 'auxiliary_storage_labeling_show', });
lyr_Jacquevillesp_1.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADM3_FR': 'TextEdit', 'ADM3_PCODE': 'TextEdit', 'ADM3_REF': 'TextEdit', 'ADM3ALT1FR': 'TextEdit', 'ADM3ALT2FR': 'TextEdit', 'ADM2_FR': 'TextEdit', 'ADM2_PCODE': 'TextEdit', 'ADM1_FR': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM0_FR': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'date': 'DateTime', 'validOn': 'DateTime', 'validTo': 'DateTime', 'POPULATION': 'TextEdit', });
lyr_DYNAMIQUE2020_2.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Superficie': 'Range', });
lyr_Dynamique2000_3.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'SUPERFICIE': 'Range', });
lyr_DYNAMIQUE1990_4.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'superficie': 'Range', });
lyr_COMMUNESCIV_5.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADM3_FR': 'TextEdit', 'ADM3_PCODE': 'TextEdit', 'ADM3_REF': 'TextEdit', 'ADM3ALT1FR': 'TextEdit', 'ADM3ALT2FR': 'TextEdit', 'ADM2_FR': 'TextEdit', 'ADM2_PCODE': 'TextEdit', 'ADM1_FR': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM0_FR': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'date': 'DateTime', 'validOn': 'DateTime', 'validTo': 'DateTime', 'POPULATION': 'TextEdit', 'auxiliary_storage_labeling_show': 'Hidden', });
lyr_Jacquevillesp_1.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADM3_FR': 'no label', 'ADM3_PCODE': 'no label', 'ADM3_REF': 'no label', 'ADM3ALT1FR': 'no label', 'ADM3ALT2FR': 'no label', 'ADM2_FR': 'no label', 'ADM2_PCODE': 'no label', 'ADM1_FR': 'header label - always visible', 'ADM1_PCODE': 'no label', 'ADM0_FR': 'header label - always visible', 'ADM0_PCODE': 'no label', 'date': 'no label', 'validOn': 'no label', 'validTo': 'no label', 'POPULATION': 'no label', });
lyr_DYNAMIQUE2020_2.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Superficie': 'header label - always visible', });
lyr_Dynamique2000_3.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'SUPERFICIE': 'no label', });
lyr_DYNAMIQUE1990_4.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'superficie': 'no label', });
lyr_COMMUNESCIV_5.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADM3_FR': 'no label', 'ADM3_PCODE': 'no label', 'ADM3_REF': 'no label', 'ADM3ALT1FR': 'no label', 'ADM3ALT2FR': 'no label', 'ADM2_FR': 'header label - always visible', 'ADM2_PCODE': 'no label', 'ADM1_FR': 'header label - always visible', 'ADM1_PCODE': 'no label', 'ADM0_FR': 'header label - always visible', 'ADM0_PCODE': 'header label - always visible', 'date': 'no label', 'validOn': 'no label', 'validTo': 'no label', 'POPULATION': 'no label', });
lyr_COMMUNESCIV_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});