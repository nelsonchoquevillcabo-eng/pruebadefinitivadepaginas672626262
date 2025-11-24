var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_sitech_red_departamental_2025_1 = new ol.format.GeoJSON();
var features_sitech_red_departamental_2025_1 = format_sitech_red_departamental_2025_1.readFeatures(json_sitech_red_departamental_2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sitech_red_departamental_2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sitech_red_departamental_2025_1.addFeatures(features_sitech_red_departamental_2025_1);
var lyr_sitech_red_departamental_2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sitech_red_departamental_2025_1, 
                style: style_sitech_red_departamental_2025_1,
                popuplayertitle: 'sitech_red_departamental_2025',
                interactive: true,
                title: '<img src="styles/legend/sitech_red_departamental_2025_1.png" /> sitech_red_departamental_2025'
            });
var format_sigil_cauce_principal_2 = new ol.format.GeoJSON();
var features_sigil_cauce_principal_2 = format_sigil_cauce_principal_2.readFeatures(json_sigil_cauce_principal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sigil_cauce_principal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sigil_cauce_principal_2.addFeatures(features_sigil_cauce_principal_2);
var lyr_sigil_cauce_principal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sigil_cauce_principal_2, 
                style: style_sigil_cauce_principal_2,
                popuplayertitle: 'sigil_cauce_principal',
                interactive: true,
                title: '<img src="styles/legend/sigil_cauce_principal_2.png" /> sigil_cauce_principal'
            });
var format_rios_principales_3 = new ol.format.GeoJSON();
var features_rios_principales_3 = format_rios_principales_3.readFeatures(json_rios_principales_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_principales_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_principales_3.addFeatures(features_rios_principales_3);
var lyr_rios_principales_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_principales_3, 
                style: style_rios_principales_3,
                popuplayertitle: 'rios_principales',
                interactive: true,
                title: '<img src="styles/legend/rios_principales_3.png" /> rios_principales'
            });
var format_red_vial_fundamental_4 = new ol.format.GeoJSON();
var features_red_vial_fundamental_4 = format_red_vial_fundamental_4.readFeatures(json_red_vial_fundamental_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_red_vial_fundamental_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_red_vial_fundamental_4.addFeatures(features_red_vial_fundamental_4);
var lyr_red_vial_fundamental_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_red_vial_fundamental_4, 
                style: style_red_vial_fundamental_4,
                popuplayertitle: 'red_vial_fundamental',
                interactive: true,
                title: '<img src="styles/legend/red_vial_fundamental_4.png" /> red_vial_fundamental'
            });
var format_222AguasssssAguasssss_5 = new ol.format.GeoJSON();
var features_222AguasssssAguasssss_5 = format_222AguasssssAguasssss_5.readFeatures(json_222AguasssssAguasssss_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_222AguasssssAguasssss_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_222AguasssssAguasssss_5.addFeatures(features_222AguasssssAguasssss_5);
var lyr_222AguasssssAguasssss_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_222AguasssssAguasssss_5, 
                style: style_222AguasssssAguasssss_5,
                popuplayertitle: '222Aguasssss — Aguasssss',
                interactive: true,
                title: '<img src="styles/legend/222AguasssssAguasssss_5.png" /> 222Aguasssss — Aguasssss'
            });
var format_presupuesto_municipal_6 = new ol.format.GeoJSON();
var features_presupuesto_municipal_6 = format_presupuesto_municipal_6.readFeatures(json_presupuesto_municipal_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_presupuesto_municipal_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_presupuesto_municipal_6.addFeatures(features_presupuesto_municipal_6);
var lyr_presupuesto_municipal_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_presupuesto_municipal_6, 
                style: style_presupuesto_municipal_6,
                popuplayertitle: 'presupuesto_municipal',
                interactive: true,
                title: '<img src="styles/legend/presupuesto_municipal_6.png" /> presupuesto_municipal'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_sitech_red_departamental_2025_1.setVisible(true);lyr_sigil_cauce_principal_2.setVisible(true);lyr_rios_principales_3.setVisible(true);lyr_red_vial_fundamental_4.setVisible(true);lyr_222AguasssssAguasssss_5.setVisible(true);lyr_presupuesto_municipal_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_sitech_red_departamental_2025_1,lyr_sigil_cauce_principal_2,lyr_rios_principales_3,lyr_red_vial_fundamental_4,lyr_222AguasssssAguasssss_5,lyr_presupuesto_municipal_6];
lyr_sitech_red_departamental_2025_1.set('fieldAliases', {'id': 'id', 'codigo': 'codigo', 'tramo': 'tramo', 'longitud_k': 'longitud_k', 'ancho_plat': 'ancho_plat', 'municipio': 'municipio', });
lyr_sigil_cauce_principal_2.set('fieldAliases', {'segment_id': 'segment_id', 'nodo_a': 'nodo_a', 'nodo_b': 'nodo_b', 'orden': 'orden', 'orden_cell': 'orden_cell', 'long_km': 'long_km', 'cod_cuenca': 'cod_cuenca', 'departamen': 'departamen', 'nom_rio': 'nom_rio', });
lyr_rios_principales_3.set('fieldAliases', {'objectid_1': 'objectid_1', 'objectid': 'objectid', 'folderpath': 'folderpath', 'shape_leng': 'shape_leng', 'cod_objeto': 'cod_objeto', 'tema': 'tema', 'cod_hyp': 'cod_hyp', 'typo_hyp': 'typo_hyp', 'cod_tema': 'cod_tema', 'nma': 'nma', 'nm3': 'nm3', 'objeto': 'objeto', 'shape_le_1': 'shape_le_1', 'shape_le_2': 'shape_le_2', 'shape_area': 'shape_area', 'nombre': 'nombre', });
lyr_red_vial_fundamental_4.set('fieldAliases', {'oid_': 'oid_', 'name': 'name', 'folderpath': 'folderpath', 'symbolid': 'symbolid', 'altmode': 'altmode', 'base': 'base', 'clamped': 'clamped', 'extruded': 'extruded', 'snippet': 'snippet', 'popupinfo': 'popupinfo', 'shape_leng': 'shape_leng', });
lyr_222AguasssssAguasssss_5.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_presupuesto_municipal_6.set('fieldAliases', {'id': 'id', 'departamen': 'departamen', 'municipio': 'municipio', 'ppto_aprob': 'ppto_aprob', 'cred_vig': 'cred_vig', 'presu2015': 'presu2015', 'porc_var': 'porc_var', 'libre': 'libre', 'pdc': 'pdc', 'suma': 'suma', 'quien_gano': 'quien_gano', 'porc_PDC': 'porc_PDC', });
lyr_sitech_red_departamental_2025_1.set('fieldImages', {'id': 'TextEdit', 'codigo': 'TextEdit', 'tramo': 'TextEdit', 'longitud_k': 'TextEdit', 'ancho_plat': 'TextEdit', 'municipio': 'TextEdit', });
lyr_sigil_cauce_principal_2.set('fieldImages', {'segment_id': 'TextEdit', 'nodo_a': 'TextEdit', 'nodo_b': 'TextEdit', 'orden': 'TextEdit', 'orden_cell': 'TextEdit', 'long_km': 'TextEdit', 'cod_cuenca': 'Range', 'departamen': 'TextEdit', 'nom_rio': 'TextEdit', });
lyr_rios_principales_3.set('fieldImages', {'objectid_1': 'TextEdit', 'objectid': 'TextEdit', 'folderpath': 'TextEdit', 'shape_leng': 'TextEdit', 'cod_objeto': 'TextEdit', 'tema': 'TextEdit', 'cod_hyp': 'TextEdit', 'typo_hyp': 'TextEdit', 'cod_tema': 'TextEdit', 'nma': 'TextEdit', 'nm3': 'TextEdit', 'objeto': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_le_2': 'TextEdit', 'shape_area': 'TextEdit', 'nombre': 'TextEdit', });
lyr_red_vial_fundamental_4.set('fieldImages', {'oid_': 'TextEdit', 'name': 'TextEdit', 'folderpath': 'TextEdit', 'symbolid': 'TextEdit', 'altmode': 'Range', 'base': 'TextEdit', 'clamped': 'Range', 'extruded': 'Range', 'snippet': 'TextEdit', 'popupinfo': 'TextEdit', 'shape_leng': 'TextEdit', });
lyr_222AguasssssAguasssss_5.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_presupuesto_municipal_6.set('fieldImages', {'id': 'TextEdit', 'departamen': 'TextEdit', 'municipio': 'TextEdit', 'ppto_aprob': 'TextEdit', 'cred_vig': 'TextEdit', 'presu2015': 'TextEdit', 'porc_var': 'TextEdit', 'libre': 'TextEdit', 'pdc': 'TextEdit', 'suma': 'TextEdit', 'quien_gano': 'TextEdit', 'porc_PDC': 'TextEdit', });
lyr_sitech_red_departamental_2025_1.set('fieldLabels', {'id': 'no label', 'codigo': 'no label', 'tramo': 'no label', 'longitud_k': 'no label', 'ancho_plat': 'no label', 'municipio': 'no label', });
lyr_sigil_cauce_principal_2.set('fieldLabels', {'segment_id': 'no label', 'nodo_a': 'no label', 'nodo_b': 'no label', 'orden': 'no label', 'orden_cell': 'no label', 'long_km': 'no label', 'cod_cuenca': 'no label', 'departamen': 'no label', 'nom_rio': 'no label', });
lyr_rios_principales_3.set('fieldLabels', {'objectid_1': 'no label', 'objectid': 'no label', 'folderpath': 'no label', 'shape_leng': 'no label', 'cod_objeto': 'no label', 'tema': 'no label', 'cod_hyp': 'no label', 'typo_hyp': 'no label', 'cod_tema': 'no label', 'nma': 'no label', 'nm3': 'no label', 'objeto': 'no label', 'shape_le_1': 'no label', 'shape_le_2': 'no label', 'shape_area': 'no label', 'nombre': 'no label', });
lyr_red_vial_fundamental_4.set('fieldLabels', {'oid_': 'no label', 'name': 'no label', 'folderpath': 'no label', 'symbolid': 'no label', 'altmode': 'no label', 'base': 'no label', 'clamped': 'no label', 'extruded': 'no label', 'snippet': 'no label', 'popupinfo': 'no label', 'shape_leng': 'no label', });
lyr_222AguasssssAguasssss_5.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_presupuesto_municipal_6.set('fieldLabels', {'id': 'no label', 'departamen': 'no label', 'municipio': 'no label', 'ppto_aprob': 'no label', 'cred_vig': 'no label', 'presu2015': 'no label', 'porc_var': 'no label', 'libre': 'no label', 'pdc': 'no label', 'suma': 'no label', 'quien_gano': 'no label', 'porc_PDC': 'no label', });
lyr_presupuesto_municipal_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});