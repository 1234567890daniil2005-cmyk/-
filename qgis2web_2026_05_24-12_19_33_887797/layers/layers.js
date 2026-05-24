var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr__modified_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'геопривязка_modified<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/_modified_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3002121.109275, 7390103.573302, 3009106.652437, 7393686.880572]
        })
    });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'водоохр зона',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> водоохр зона'
            });
var format_0_3 = new ol.format.GeoJSON();
var features_0_3 = format_0_3.readFeatures(json_0_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_0_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_0_3.addFeatures(features_0_3);
var lyr_0_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_0_3, 
                style: style_0_3,
                popuplayertitle: 'остальное0',
                interactive: true,
                title: '<img src="styles/legend/0_3.png" /> остальное0'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Сетка',
                interactive: true,
    title: 'Сетка<br />\
    <img src="styles/legend/_4_0.png" /> 0 - 0,51 <br />\
    <img src="styles/legend/_4_1.png" /> 0,51 - 1,1 <br />\
    <img src="styles/legend/_4_2.png" /> 1,1 - 1111 <br />' });

lyr_OSMStandard_0.setVisible(true);lyr__modified_1.setVisible(true);lyr__2.setVisible(true);lyr_0_3.setVisible(true);lyr__4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr__modified_1,lyr__2,lyr_0_3,lyr__4];
lyr__2.set('fieldAliases', {'id': 'id', 'area': 'area', });
lyr_0_3.set('fieldAliases', {'id': 'id', 'area': 'area', });
lyr__4.set('fieldAliases', {'id': 'id', 'минус': 'минус', 'плюс05': 'плюс05', 'k1': 'k1', 'k2': 'k2', 'k3': 'k3', 'area': 'area', 'area*k3': 'area*k3', 'area*kdeli': 'area*kdeli', 'минус25 по квадратам_area': 'минус25 по квадратам_area', 'плюс05_area': 'плюс05_area', 'водоохр зона_area': 'водоохр зона_area', 'остальное0_area': 'остальное0_area', });
lyr__2.set('fieldImages', {'id': 'TextEdit', 'area': 'TextEdit', });
lyr_0_3.set('fieldImages', {'id': 'TextEdit', 'area': 'TextEdit', });
lyr__4.set('fieldImages', {'id': 'TextEdit', 'минус': 'TextEdit', 'плюс05': 'TextEdit', 'k1': 'TextEdit', 'k2': 'TextEdit', 'k3': 'TextEdit', 'area': 'TextEdit', 'area*k3': 'TextEdit', 'area*kdeli': 'TextEdit', 'минус25 по квадратам_area': 'TextEdit', 'плюс05_area': 'TextEdit', 'водоохр зона_area': 'TextEdit', 'остальное0_area': 'TextEdit', });
lyr__2.set('fieldLabels', {'id': 'no label', 'area': 'no label', });
lyr_0_3.set('fieldLabels', {'id': 'no label', 'area': 'no label', });
lyr__4.set('fieldLabels', {'id': 'no label', 'минус': 'no label', 'плюс05': 'no label', 'k1': 'no label', 'k2': 'no label', 'k3': 'no label', 'area': 'no label', 'area*k3': 'no label', 'area*kdeli': 'no label', 'минус25 по квадратам_area': 'no label', 'плюс05_area': 'no label', 'водоохр зона_area': 'no label', 'остальное0_area': 'no label', });
lyr__4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});