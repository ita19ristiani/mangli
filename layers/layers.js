var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PoligonSawah_1 = new ol.format.GeoJSON();
var features_PoligonSawah_1 = format_PoligonSawah_1.readFeatures(json_PoligonSawah_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonSawah_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonSawah_1.addFeatures(features_PoligonSawah_1);
var lyr_PoligonSawah_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonSawah_1,
maxResolution:5.884298427913284,
 
                style: style_PoligonSawah_1,
                popuplayertitle: 'Poligon Sawah',
                interactive: true,
                title: '<img src="styles/legend/PoligonSawah_1.png" /> Poligon Sawah'
            });
var format_RW_2 = new ol.format.GeoJSON();
var features_RW_2 = format_RW_2.readFeatures(json_RW_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RW_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RW_2.addFeatures(features_RW_2);
var lyr_RW_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RW_2,
maxResolution:5.884298427913284,
 
                style: style_RW_2,
                popuplayertitle: 'RW',
                interactive: true,
    title: 'RW<br />\
    <img src="styles/legend/RW_2_0.png" /> RW 1<br />\
    <img src="styles/legend/RW_2_1.png" /> RW 2<br />'
        });
var format_RT_3 = new ol.format.GeoJSON();
var features_RT_3 = format_RT_3.readFeatures(json_RT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RT_3.addFeatures(features_RT_3);
var lyr_RT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RT_3,
maxResolution:1.471074606978321,
 
                style: style_RT_3,
                popuplayertitle: 'RT',
                interactive: true,
    title: 'RT<br />\
    <img src="styles/legend/RT_3_0.png" /> RT 1 RW 1<br />\
    <img src="styles/legend/RT_3_1.png" /> RT 1 RW 2<br />\
    <img src="styles/legend/RT_3_2.png" /> RT 2 RW 1<br />\
    <img src="styles/legend/RT_3_3.png" /> RT 2 RW 2<br />\
    <img src="styles/legend/RT_3_4.png" /> RT 3 RW 1<br />\
    <img src="styles/legend/RT_3_5.png" /> RT 3 RW 2<br />\
    <img src="styles/legend/RT_3_6.png" /> RT 4 RW 1<br />\
    <img src="styles/legend/RT_3_7.png" /> RT 4 RW 2<br />\
    <img src="styles/legend/RT_3_8.png" /> RT 5 RW 1<br />\
    <img src="styles/legend/RT_3_9.png" /> RT 5 RW 2<br />\
    <img src="styles/legend/RT_3_10.png" /> RT 6 RW 1<br />\
    <img src="styles/legend/RT_3_11.png" /> RT 6 RW 2<br />\
    <img src="styles/legend/RT_3_12.png" /> RT 7 RW 1<br />\
    <img src="styles/legend/RT_3_13.png" /> RT 7 RW 2<br />\
    <img src="styles/legend/RT_3_14.png" /> RT 8 RW 2<br />\
    <img src="styles/legend/RT_3_15.png" /> RT 9 RW 2<br />'
        });
var format_PoligonBangunan_4 = new ol.format.GeoJSON();
var features_PoligonBangunan_4 = format_PoligonBangunan_4.readFeatures(json_PoligonBangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonBangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonBangunan_4.addFeatures(features_PoligonBangunan_4);
var lyr_PoligonBangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonBangunan_4,
maxResolution:1.9913975880873485,
 
                style: style_PoligonBangunan_4,
                popuplayertitle: 'Poligon Bangunan',
                interactive: true,
                title: '<img src="styles/legend/PoligonBangunan_4.png" /> Poligon Bangunan'
            });
var format_PoligonMakam_5 = new ol.format.GeoJSON();
var features_PoligonMakam_5 = format_PoligonMakam_5.readFeatures(json_PoligonMakam_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonMakam_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonMakam_5.addFeatures(features_PoligonMakam_5);
var lyr_PoligonMakam_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonMakam_5,
maxResolution:5.884298427913284,
 
                style: style_PoligonMakam_5,
                popuplayertitle: 'Poligon Makam',
                interactive: true,
                title: '<img src="styles/legend/PoligonMakam_5.png" /> Poligon Makam'
            });
var format_PoligonHutan_6 = new ol.format.GeoJSON();
var features_PoligonHutan_6 = format_PoligonHutan_6.readFeatures(json_PoligonHutan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonHutan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonHutan_6.addFeatures(features_PoligonHutan_6);
var lyr_PoligonHutan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonHutan_6,
maxResolution:5.884298427913284,
 
                style: style_PoligonHutan_6,
                popuplayertitle: 'Poligon Hutan',
                interactive: true,
                title: '<img src="styles/legend/PoligonHutan_6.png" /> Poligon Hutan'
            });
var format_PoligonLapangan_7 = new ol.format.GeoJSON();
var features_PoligonLapangan_7 = format_PoligonLapangan_7.readFeatures(json_PoligonLapangan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonLapangan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonLapangan_7.addFeatures(features_PoligonLapangan_7);
var lyr_PoligonLapangan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonLapangan_7,
maxResolution:5.884298427913284,
 
                style: style_PoligonLapangan_7,
                popuplayertitle: 'Poligon Lapangan',
                interactive: true,
                title: '<img src="styles/legend/PoligonLapangan_7.png" /> Poligon Lapangan'
            });
var format_Sungai_8 = new ol.format.GeoJSON();
var features_Sungai_8 = format_Sungai_8.readFeatures(json_Sungai_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_8.addFeatures(features_Sungai_8);
var lyr_Sungai_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_8,
maxResolution:3.080491276748816,
 
                style: style_Sungai_8,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_8.png" /> Sungai'
            });
var format_LineGang_9 = new ol.format.GeoJSON();
var features_LineGang_9 = format_LineGang_9.readFeatures(json_LineGang_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineGang_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineGang_9.addFeatures(features_LineGang_9);
var lyr_LineGang_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineGang_9,
maxResolution:3.080491276748816,
 
                style: style_LineGang_9,
                popuplayertitle: 'Line Gang',
                interactive: true,
                title: '<img src="styles/legend/LineGang_9.png" /> Line Gang'
            });
var format_LineDesa_10 = new ol.format.GeoJSON();
var features_LineDesa_10 = format_LineDesa_10.readFeatures(json_LineDesa_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineDesa_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineDesa_10.addFeatures(features_LineDesa_10);
var lyr_LineDesa_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineDesa_10,
maxResolution:3.080491276748816,
 
                style: style_LineDesa_10,
                popuplayertitle: 'Line Desa',
                interactive: true,
                title: '<img src="styles/legend/LineDesa_10.png" /> Line Desa'
            });
var format_LineKecamatan_11 = new ol.format.GeoJSON();
var features_LineKecamatan_11 = format_LineKecamatan_11.readFeatures(json_LineKecamatan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineKecamatan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineKecamatan_11.addFeatures(features_LineKecamatan_11);
var lyr_LineKecamatan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineKecamatan_11,
maxResolution:3.080491276748816,
 
                style: style_LineKecamatan_11,
                popuplayertitle: 'Line Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/LineKecamatan_11.png" /> Line Kecamatan'
            });
var format_Point_12 = new ol.format.GeoJSON();
var features_Point_12 = format_Point_12.readFeatures(json_Point_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Point_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Point_12.addFeatures(features_Point_12);
cluster_Point_12 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Point_12
});
var lyr_Point_12 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Point_12,
maxResolution:0.9955587717129127,
 
                style: style_Point_12,
                popuplayertitle: 'Point',
                interactive: true,
    title: 'Point<br />\
    <img src="styles/legend/Point_12_0.png" /> AHE<br />\
    <img src="styles/legend/Point_12_1.png" /> Balai Desa Mangli<br />\
    <img src="styles/legend/Point_12_2.png" /> Bella Loundry<br />\
    <img src="styles/legend/Point_12_3.png" /> Bengkel Aira<br />\
    <img src="styles/legend/Point_12_4.png" /> Bengkel Alfian<br />\
    <img src="styles/legend/Point_12_5.png" /> Bengkel Ozan<br />\
    <img src="styles/legend/Point_12_6.png" /> BRI Link Aziz<br />\
    <img src="styles/legend/Point_12_7.png" /> Konter dan BRI Link Hakim<br />\
    <img src="styles/legend/Point_12_8.png" /> Konter dan BRI Link Moza<br />\
    <img src="styles/legend/Point_12_9.png" /> Lapak Mie Jebew<br />\
    <img src="styles/legend/Point_12_10.png" /> Lapangan Bojongbarang<br />\
    <img src="styles/legend/Point_12_11.png" /> Makam Dawa<br />\
    <img src="styles/legend/Point_12_12.png" /> Makam Kalapacung<br />\
    <img src="styles/legend/Point_12_13.png" /> Makam Kalijambe<br />\
    <img src="styles/legend/Point_12_14.png" /> Masjid An-Nur<br />\
    <img src="styles/legend/Point_12_15.png" /> Masjid Darussa\'adah<br />\
    <img src="styles/legend/Point_12_16.png" /> Masjid Jami Al-aula<br />\
    <img src="styles/legend/Point_12_17.png" /> MI AL HUDA MANGLI<br />\
    <img src="styles/legend/Point_12_18.png" /> Mie Biting Hot<br />\
    <img src="styles/legend/Point_12_19.png" /> Musola Al-Ikhlas<br />\
    <img src="styles/legend/Point_12_20.png" /> Musola Assalam<br />\
    <img src="styles/legend/Point_12_21.png" /> Musola Baitul Husen<br />\
    <img src="styles/legend/Point_12_22.png" /> Musola Baitul Karim<br />\
    <img src="styles/legend/Point_12_23.png" /> Musola Baitul Manan<br />\
    <img src="styles/legend/Point_12_24.png" /> Musola Baitul Muslimin<br />\
    <img src="styles/legend/Point_12_25.png" /> Musola Baitul Mustofa<br />\
    <img src="styles/legend/Point_12_26.png" /> Musola Baiturohim<br />\
    <img src="styles/legend/Point_12_27.png" /> Musola Baiturrohman 1<br />\
    <img src="styles/legend/Point_12_28.png" /> Musola Baiturrohman 2<br />\
    <img src="styles/legend/Point_12_29.png" /> Musola Darul Falah<br />\
    <img src="styles/legend/Point_12_30.png" /> Pak Kades<br />\
    <img src="styles/legend/Point_12_31.png" /> PAUD Dahlia<br />\
    <img src="styles/legend/Point_12_32.png" /> Ponpes dan TPQ Muta\'alimin<br />\
    <img src="styles/legend/Point_12_33.png" /> Ponpes Dzikrul Ghofilin<br />\
    <img src="styles/legend/Point_12_34.png" /> RPQ Fadlul Qur\'an<br />\
    <img src="styles/legend/Point_12_35.png" /> RR<br />\
    <img src="styles/legend/Point_12_36.png" /> Rumah Ristia<br />\
    <img src="styles/legend/Point_12_37.png" /> SDN 1 MANGLI<br />\
    <img src="styles/legend/Point_12_38.png" /> SDN 2 MANGLI<br />\
    <img src="styles/legend/Point_12_39.png" /> TK Pertiwi Mangli<br />\
    <img src="styles/legend/Point_12_40.png" /> Toko Beras<br />\
    <img src="styles/legend/Point_12_41.png" /> Toko Buah<br />\
    <img src="styles/legend/Point_12_42.png" /> Toko Imah Aksesoris<br />\
    <img src="styles/legend/Point_12_43.png" /> Toko Pertanian<br />\
    <img src="styles/legend/Point_12_44.png" /> Toko Sembako Ais<br />\
    <img src="styles/legend/Point_12_45.png" /> Toko Sembako Berlin<br />\
    <img src="styles/legend/Point_12_46.png" /> Toko Sembako Salsa<br />\
    <img src="styles/legend/Point_12_47.png" /> TPQ Al-Hikmah<br />\
    <img src="styles/legend/Point_12_48.png" /> TPQ Az-zahra<br />\
    <img src="styles/legend/Point_12_49.png" /> WM Shop Fashion<br />'
        });
var format_PointBalaidesa_13 = new ol.format.GeoJSON();
var features_PointBalaidesa_13 = format_PointBalaidesa_13.readFeatures(json_PointBalaidesa_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointBalaidesa_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointBalaidesa_13.addFeatures(features_PointBalaidesa_13);
var lyr_PointBalaidesa_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointBalaidesa_13,
maxResolution:5.884298427913284,
 
                style: style_PointBalaidesa_13,
                popuplayertitle: 'Point Balai desa',
                interactive: true,
                title: '<img src="styles/legend/PointBalaidesa_13.png" /> Point Balai desa'
            });
var format_PoligonDesa_14 = new ol.format.GeoJSON();
var features_PoligonDesa_14 = format_PoligonDesa_14.readFeatures(json_PoligonDesa_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonDesa_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonDesa_14.addFeatures(features_PoligonDesa_14);
var lyr_PoligonDesa_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonDesa_14, 
                style: style_PoligonDesa_14,
                popuplayertitle: 'Poligon Desa',
                interactive: true,
                title: '<img src="styles/legend/PoligonDesa_14.png" /> Poligon Desa'
            });
var group_Lokasi = new ol.layer.Group({
                                layers: [lyr_Point_12,lyr_PointBalaidesa_13,],
                                fold: "open",
                                title: 'Lokasi'});
var group_Jalan = new ol.layer.Group({
                                layers: [lyr_LineGang_9,lyr_LineDesa_10,lyr_LineKecamatan_11,],
                                fold: "open",
                                title: 'Jalan'});
var group_Perairan = new ol.layer.Group({
                                layers: [lyr_Sungai_8,],
                                fold: "open",
                                title: 'Perairan'});
var group_Wilayah = new ol.layer.Group({
                                layers: [lyr_PoligonSawah_1,lyr_RW_2,lyr_RT_3,lyr_PoligonBangunan_4,lyr_PoligonMakam_5,lyr_PoligonHutan_6,lyr_PoligonLapangan_7,],
                                fold: "open",
                                title: 'Wilayah'});

lyr_OpenStreetMap_0.setVisible(true);lyr_PoligonSawah_1.setVisible(true);lyr_RW_2.setVisible(true);lyr_RT_3.setVisible(true);lyr_PoligonBangunan_4.setVisible(true);lyr_PoligonMakam_5.setVisible(true);lyr_PoligonHutan_6.setVisible(true);lyr_PoligonLapangan_7.setVisible(true);lyr_Sungai_8.setVisible(true);lyr_LineGang_9.setVisible(true);lyr_LineDesa_10.setVisible(true);lyr_LineKecamatan_11.setVisible(true);lyr_Point_12.setVisible(true);lyr_PointBalaidesa_13.setVisible(true);lyr_PoligonDesa_14.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_Wilayah,group_Perairan,group_Jalan,group_Lokasi,lyr_PoligonDesa_14];
lyr_PoligonSawah_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_RW_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_RT_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PoligonBangunan_4.set('fieldAliases', {'osm_id': 'osm_id', });
lyr_PoligonMakam_5.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PoligonHutan_6.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PoligonLapangan_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Sungai_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_LineGang_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_LineDesa_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_LineKecamatan_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Point_12.set('fieldAliases', {'id': 'id', 'lokasi': 'lokasi', 'nama': 'nama', });
lyr_PointBalaidesa_13.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PoligonDesa_14.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PoligonSawah_1.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_RW_2.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_RT_3.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PoligonBangunan_4.set('fieldImages', {'osm_id': 'TextEdit', });
lyr_PoligonMakam_5.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PoligonHutan_6.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PoligonLapangan_7.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Sungai_8.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_LineGang_9.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_LineDesa_10.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_LineKecamatan_11.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Point_12.set('fieldImages', {'id': 'TextEdit', 'lokasi': 'TextEdit', 'nama': 'TextEdit', });
lyr_PointBalaidesa_13.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PoligonDesa_14.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PoligonSawah_1.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_RW_2.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_RT_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PoligonBangunan_4.set('fieldLabels', {'osm_id': 'no label', });
lyr_PoligonMakam_5.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PoligonHutan_6.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PoligonLapangan_7.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Sungai_8.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_LineGang_9.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_LineDesa_10.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_LineKecamatan_11.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Point_12.set('fieldLabels', {'id': 'no label', 'lokasi': 'header label - always visible', 'nama': 'header label - always visible', });
lyr_PointBalaidesa_13.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PoligonDesa_14.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PoligonDesa_14.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});