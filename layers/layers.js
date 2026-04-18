var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_SHP_OKUS_1 = new ol.format.GeoJSON();
var features_SHP_OKUS_1 = format_SHP_OKUS_1.readFeatures(json_SHP_OKUS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHP_OKUS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHP_OKUS_1.addFeatures(features_SHP_OKUS_1);
var lyr_SHP_OKUS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHP_OKUS_1, 
                style: style_SHP_OKUS_1,
                popuplayertitle: 'SHP_OKUS',
                interactive: true,
                title: '<img src="styles/legend/SHP_OKUS_1.png" /> SHP_OKUS'
            });
var format_DataLokasiWisataOKUStitik_wisata_okus_2 = new ol.format.GeoJSON();
var features_DataLokasiWisataOKUStitik_wisata_okus_2 = format_DataLokasiWisataOKUStitik_wisata_okus_2.readFeatures(json_DataLokasiWisataOKUStitik_wisata_okus_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataLokasiWisataOKUStitik_wisata_okus_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataLokasiWisataOKUStitik_wisata_okus_2.addFeatures(features_DataLokasiWisataOKUStitik_wisata_okus_2);
var lyr_DataLokasiWisataOKUStitik_wisata_okus_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataLokasiWisataOKUStitik_wisata_okus_2, 
                style: style_DataLokasiWisataOKUStitik_wisata_okus_2,
                popuplayertitle: 'Data Lokasi Wisata OKUS — titik_wisata_okus',
                interactive: true,
                title: '<img src="styles/legend/DataLokasiWisataOKUStitik_wisata_okus_2.png" /> Data Lokasi Wisata OKUS — titik_wisata_okus'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_SHP_OKUS_1.setVisible(true);lyr_DataLokasiWisataOKUStitik_wisata_okus_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_SHP_OKUS_1,lyr_DataLokasiWisataOKUStitik_wisata_okus_2];
lyr_SHP_OKUS_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_DataLokasiWisataOKUStitik_wisata_okus_2.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Deskripsi': 'Deskripsi', ' Biaya Masuk': ' Biaya Masuk', 'Foto': 'Foto', });
lyr_SHP_OKUS_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_DataLokasiWisataOKUStitik_wisata_okus_2.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'Deskripsi': 'TextEdit', ' Biaya Masuk': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_SHP_OKUS_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_DataLokasiWisataOKUStitik_wisata_okus_2.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'Deskripsi': 'no label', ' Biaya Masuk': 'no label', 'Foto': 'no label', });
lyr_DataLokasiWisataOKUStitik_wisata_okus_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});