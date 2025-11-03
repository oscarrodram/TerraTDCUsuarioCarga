sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox",
	"sap/m/MessageToast"
], (Controller, JSONModel, MessageBox, MessageToast) => {
	"use strict";

	// Global variables
	var sServiceUrl = "";
	var oModelcards = ""

	// Lista de países para el ComboBox
	const aPaises = [
		{ key: "AF", text: "Afganistán" },
		{ key: "AL", text: "Albania" },
		{ key: "DZ", text: "Argelia" },
		{ key: "AD", text: "Andorra" },
		{ key: "AO", text: "Angola" },
		{ key: "AG", text: "Antigua y Barbuda" },
		{ key: "SA", text: "Arabia Saudita" },
		{ key: "AR", text: "Argentina" },
		{ key: "AM", text: "Armenia" },
		{ key: "AU", text: "Australia" },
		{ key: "AT", text: "Austria" },
		{ key: "AZ", text: "Azerbaiyán" },
		{ key: "BS", text: "Bahamas" },
		{ key: "BD", text: "Bangladesh" },
		{ key: "BB", text: "Barbados" },
		{ key: "BH", text: "Baréin" },
		{ key: "BE", text: "Bélgica" },
		{ key: "BZ", text: "Belice" },
		{ key: "BJ", text: "Benín" },
		{ key: "BY", text: "Bielorrusia" },
		{ key: "MM", text: "Birmania" },
		{ key: "BO", text: "Bolivia" },
		{ key: "BA", text: "Bosnia y Herzegovina" },
		{ key: "BW", text: "Botsuana" },
		{ key: "BR", text: "Brasil" },
		{ key: "BN", text: "Brunéi" },
		{ key: "BG", text: "Bulgaria" },
		{ key: "BF", text: "Burkina Faso" },
		{ key: "BI", text: "Burundi" },
		{ key: "BT", text: "Bután" },
		{ key: "CV", text: "Cabo Verde" },
		{ key: "KH", text: "Camboya" },
		{ key: "CM", text: "Camerún" },
		{ key: "CA", text: "Canadá" },
		{ key: "QA", text: "Catar" },
		{ key: "TD", text: "Chad" },
		{ key: "CL", text: "Chile" },
		{ key: "CN", text: "China" },
		{ key: "CY", text: "Chipre" },
		{ key: "CO", text: "Colombia" },
		{ key: "KM", text: "Comoras" },
		{ key: "KP", text: "Corea del Norte" },
		{ key: "KR", text: "Corea del Sur" },
		{ key: "CI", text: "Costa de Marfil" },
		{ key: "CR", text: "Costa Rica" },
		{ key: "HR", text: "Croacia" },
		{ key: "CU", text: "Cuba" },
		{ key: "DK", text: "Dinamarca" },
		{ key: "DM", text: "Dominica" },
		{ key: "EC", text: "Ecuador" },
		{ key: "EG", text: "Egipto" },
		{ key: "SV", text: "El Salvador" },
		{ key: "AE", text: "Emiratos Árabes Unidos" },
		{ key: "ER", text: "Eritrea" },
		{ key: "SK", text: "Eslovaquia" },
		{ key: "SI", text: "Eslovenia" },
		{ key: "ES", text: "España" },
		{ key: "US", text: "Estados Unidos" },
		{ key: "EE", text: "Estonia" },
		{ key: "ET", text: "Etiopía" },
		{ key: "PH", text: "Filipinas" },
		{ key: "FI", text: "Finlandia" },
		{ key: "FJ", text: "Fiyi" },
		{ key: "FR", text: "Francia" },
		{ key: "GA", text: "Gabón" },
		{ key: "GM", text: "Gambia" },
		{ key: "GE", text: "Georgia" },
		{ key: "GH", text: "Ghana" },
		{ key: "GD", text: "Granada" },
		{ key: "GR", text: "Grecia" },
		{ key: "GT", text: "Guatemala" },
		{ key: "GN", text: "Guinea" },
		{ key: "GW", text: "Guinea-Bisáu" },
		{ key: "GQ", text: "Guinea Ecuatorial" },
		{ key: "GY", text: "Guyana" },
		{ key: "HT", text: "Haití" },
		{ key: "HN", text: "Honduras" },
		{ key: "HU", text: "Hungría" },
		{ key: "IN", text: "India" },
		{ key: "ID", text: "Indonesia" },
		{ key: "IQ", text: "Irak" },
		{ key: "IR", text: "Irán" },
		{ key: "IE", text: "Irlanda" },
		{ key: "IS", text: "Islandia" },
		{ key: "IL", text: "Israel" },
		{ key: "IT", text: "Italia" },
		{ key: "JM", text: "Jamaica" },
		{ key: "JP", text: "Japón" },
		{ key: "JO", text: "Jordania" },
		{ key: "KZ", text: "Kazajistán" },
		{ key: "KE", text: "Kenia" },
		{ key: "KG", text: "Kirguistán" },
		{ key: "KI", text: "Kiribati" },
		{ key: "KW", text: "Kuwait" },
		{ key: "LA", text: "Laos" },
		{ key: "LS", text: "Lesoto" },
		{ key: "LV", text: "Letonia" },
		{ key: "LB", text: "Líbano" },
		{ key: "LR", text: "Liberia" },
		{ key: "LY", text: "Libia" },
		{ key: "LI", text: "Liechtenstein" },
		{ key: "LT", text: "Lituania" },
		{ key: "LU", text: "Luxemburgo" },
		{ key: "MK", text: "Macedonia del Norte" },
		{ key: "MG", text: "Madagascar" },
		{ key: "MY", text: "Malasia" },
		{ key: "MW", text: "Malaui" },
		{ key: "MV", text: "Maldivas" },
		{ key: "ML", text: "Mali" },
		{ key: "MT", text: "Malta" },
		{ key: "MA", text: "Marruecos" },
		{ key: "MH", text: "Islas Marshall" },
		{ key: "MU", text: "Mauricio" },
		{ key: "MR", text: "Mauritania" },
		{ key: "MX", text: "México" },
		{ key: "FM", text: "Micronesia" },
		{ key: "MD", text: "Moldavia" },
		{ key: "MC", text: "Mónaco" },
		{ key: "MN", text: "Mongolia" },
		{ key: "ME", text: "Montenegro" },
		{ key: "MZ", text: "Mozambique" },
		{ key: "NA", text: "Namibia" },
		{ key: "NR", text: "Nauru" },
		{ key: "NP", text: "Nepal" },
		{ key: "NI", text: "Nicaragua" },
		{ key: "NE", text: "Níger" },
		{ key: "NG", text: "Nigeria" },
		{ key: "NO", text: "Noruega" },
		{ key: "NZ", text: "Nueva Zelanda" },
		{ key: "OM", text: "Omán" },
		{ key: "NL", text: "Países Bajos" },
		{ key: "PK", text: "Pakistán" },
		{ key: "PW", text: "Palaos" },
		{ key: "PA", text: "Panamá" },
		{ key: "PG", text: "Papúa Nueva Guinea" },
		{ key: "PY", text: "Paraguay" },
		{ key: "PE", text: "Perú" },
		{ key: "PL", text: "Polonia" },
		{ key: "PT", text: "Portugal" },
		{ key: "GB", text: "Reino Unido" },
		{ key: "CF", text: "República Centroafricana" },
		{ key: "CZ", text: "República Checa" },
		{ key: "CD", text: "República Democrática del Congo" },
		{ key: "DO", text: "República Dominicana" },
		{ key: "RW", text: "Ruanda" },
		{ key: "RO", text: "Rumania" },
		{ key: "RU", text: "Rusia" },
		{ key: "WS", text: "Samoa" },
		{ key: "KN", text: "San Cristóbal y Nieves" },
		{ key: "SM", text: "San Marino" },
		{ key: "VC", text: "San Vicente y las Granadinas" },
		{ key: "LC", text: "Santa Lucía" },
		{ key: "ST", text: "Santo Tomé y Príncipe" },
		{ key: "SN", text: "Senegal" },
		{ key: "RS", text: "Serbia" },
		{ key: "SC", text: "Seychelles" },
		{ key: "SL", text: "Sierra Leona" },
		{ key: "SG", text: "Singapur" },
		{ key: "SY", text: "Siria" },
		{ key: "SO", text: "Somalia" },
		{ key: "LK", text: "Sri Lanka" },
		{ key: "SZ", text: "Suazilandia" },
		{ key: "ZA", text: "Sudáfrica" },
		{ key: "SD", text: "Sudán" },
		{ key: "SS", text: "Sudán del Sur" },
		{ key: "SE", text: "Suecia" },
		{ key: "CH", text: "Suiza" },
		{ key: "SR", text: "Surinam" },
		{ key: "TH", text: "Tailandia" },
		{ key: "TZ", text: "Tanzania" },
		{ key: "TJ", text: "Tayikistán" },
		{ key: "TL", text: "Timor Oriental" },
		{ key: "TG", text: "Togo" },
		{ key: "TO", text: "Tonga" },
		{ key: "TT", text: "Trinidad y Tobago" },
		{ key: "TN", text: "Túnez" },
		{ key: "TM", text: "Turkmenistán" },
		{ key: "TR", text: "Turquía" },
		{ key: "TV", text: "Tuvalu" },
		{ key: "UA", text: "Ucrania" },
		{ key: "UG", text: "Uganda" },
		{ key: "UY", text: "Uruguay" },
		{ key: "UZ", text: "Uzbekistán" },
		{ key: "VU", text: "Vanuatu" },
		{ key: "VE", text: "Venezuela" },
		{ key: "VN", text: "Vietnam" },
		{ key: "YE", text: "Yemen" },
		{ key: "DJ", text: "Yibuti" },
		{ key: "ZM", text: "Zambia" },
		{ key: "ZW", text: "Zimbabue" }
	];

	return Controller.extend("ztdcusuariocarga.ztdcusuariocarga.controller.Main", {

		onInit: function () {
			// Inicializar almacenamiento de XML por fila
			this.oXMLDataByRow = {};
			// Inicializar almacenamiento de propina por fila
			this.oTipByRow = {};
			
			var oData = {
				nombreResponsable: "Oscar Rodríguez",
				tarjeta: "001",
				visibility: {
					filtroRangoFechas: true,
					filtroNombreProveedor: true,
					filtroEstatus: true
				},
				filterConfig: {
					availableFilters: [
						{ key: "filtroRangoFechas", label: "Rango de Fechas", visible: true },
						{ key: "filtroNombreProveedor", label: "Nombre de Proveedor", visible: true },
						{ key: "filtroEstatus", label: "Estatus", visible: true }
					]
				},
				multiSelect: {
					multiInputNombreProveedor: [],
					multiInputEstatus: [],
					multiInputNombreResponsable: [],
					multiInputTarjeta: []
				},
				// Datos originales sin filtrar (se cargan desde OData)
				originalItems: [],
				// Datos filtrados (inicialmente iguales a los originales)
				items: [],
				// Estado de filtros
				activeFilters: {
					dateRange: null,
					providers: [],
					statuses: []
				},
				filterState: {
					isFiltered: false,
					totalCount: 0,
					filteredCount: 0
				}
			};

			// Inicializar items vacíos (se cargarán desde OData)
			oData.items = [];
			oData.filterState.totalCount = 0;
			oData.filterState.filteredCount = 0;

			var oModel = new JSONModel(oData);
			this.getView().setModel(oModel);

			sServiceUrl = "/sap/opu/odata/sap/ZGW_CARDS_SRV/";
        	oModelcards = new sap.ui.model.odata.ODataModel(sServiceUrl, true);

			// Cargar datos del servicio OData
			this.loadCardsData();

		},

		/**
		 * Carga los datos del servicio OData
		 */
		loadCardsData: function() {
			var that = this;
			
			try {
				// Mostrar indicador de carga
				sap.m.MessageToast.show("Cargando datos...");
				
				// URL del servicio OData
				var sServiceUrl = "/sap/opu/odata/sap/ZGW_CARDS_SRV/zcds_fi_cards?$format=json";
				
				// Realizar llamada al servicio
				$.ajax({
					url: sServiceUrl,
					method: "GET",
					dataType: "json",
					success: function(oData) {
						that.handleCardsDataSuccess(oData);
					},
					error: function(oError) {
						that.handleCardsDataError(oError);
					}
				});
				
			} catch (oError) {
				console.error("Error al cargar datos del servicio:", oError);
				sap.m.MessageBox.error("Error al cargar los datos: " + oError.message);
			}
		},

		/**
		 * Maneja la respuesta exitosa del servicio de tarjetas
		 */
		handleCardsDataSuccess: function(oData) {
			var that = this;
			
			try {
				console.log("Datos recibidos del servicio:", oData);
				
				if (oData && oData.d && oData.d.results && oData.d.results.length > 0) {
					var aResults = oData.d.results;
					
					// Obtener el primer registro para el header
					var oFirstRecord = aResults[0];
					
					// Mapear datos para la tabla
					var aMappedItems = aResults.map(function(oRecord) {
						return {
							// Mapeos solicitados
							docUser: oRecord.DocUser || "",
							cardnumber: oRecord.Cardnumber || "",
							name: oRecord.Name || "",
							zkey: oRecord.Zkey || "",
							pos: oRecord.Pos || oRecord.PosInv || "",
							concepto: oRecord.TrnsConcept || "",
							importe: oRecord.TrnsAmount || "0.00",
							fecha: that.formatDateFromOData(oRecord.TrnsDate),
							nombreProveedor: oRecord.Proveedor || "",
							estatus: oRecord.StatusAct || "",
							// Extras útiles en otras partes del flujo
							partner: oRecord.Partner || "",
							cantidad: 1,
							clasificacion: "Egresos"
						};
					});
					
					// Actualizar el modelo con los datos mapeados
					var oModel = that.getView().getModel();
					var oModelData = oModel.getData();
					
					// Actualizar datos del header
					oModelData.nombreResponsable = oFirstRecord.Name || "";
					oModelData.tarjeta = oFirstRecord.Cardnumber || "";
					
					// Actualizar datos de la tabla
					oModelData.originalItems = aMappedItems;
					oModelData.items = aMappedItems.slice();
					oModelData.filterState.totalCount = aMappedItems.length;
					oModelData.filterState.filteredCount = aMappedItems.length;
					
					// Refrescar el modelo
					oModel.refresh(true);
					
					sap.m.MessageToast.show("Datos cargados exitosamente: " + aMappedItems.length + " registros");
					
				} else {
					sap.m.MessageBox.warning("No se encontraron datos en el servicio.");
				}
				
			} catch (oError) {
				console.error("Error al procesar datos del servicio:", oError);
				sap.m.MessageBox.error("Error al procesar los datos: " + oError.message);
			}
		},

		/**
		 * Maneja los errores del servicio de tarjetas
		 */
		handleCardsDataError: function(oError) {
			console.error("Error en servicio de tarjetas:", oError);
			
			var sErrorMessage = "Error al cargar los datos del servicio";
			if (oError.responseText) {
				try {
					var oErrorData = JSON.parse(oError.responseText);
					if (oErrorData.error && oErrorData.error.message) {
						sErrorMessage += ": " + oErrorData.error.message.value;
					}
				} catch (e) {
					sErrorMessage += ": " + oError.responseText;
				}
			} else if (oError.message) {
				sErrorMessage += ": " + oError.message;
			}
			
			sap.m.MessageBox.error(sErrorMessage);
		},

		/**
		 * Formatea una fecha desde el formato OData
		 */
		formatDateFromOData: function(sODataDate) {
			try {
				if (!sODataDate) {
					return new Date().toISOString().split('T')[0];
				}
				
				// Si viene en formato /Date(timestamp)/
				if (sODataDate.startsWith("/Date(") && sODataDate.endsWith(")/")) {
					var timestamp = parseInt(sODataDate.substring(6, sODataDate.length - 2));
					var oDate = new Date(timestamp);
					return oDate.toISOString().split('T')[0];
				}
				
				// Si ya viene en formato ISO
				if (sODataDate.includes('T')) {
					return sODataDate.split('T')[0];
				}
				
				// Formato por defecto
				return sODataDate;
				
			} catch (oError) {
				console.error("Error al formatear fecha:", oError);
				return new Date().toISOString().split('T')[0];
			}
		},

		/**
 * Muestra el diálogo de desglose al hacer click en el importe
 */
		onGetImporte: function (oEvent) {
			var that = this;
			var oLink = oEvent.getSource();
			var oRowContext = oLink.getBindingContext();
			var oRowData = oRowContext.getObject();
			
			// Obtener el índice de la fila para identificar los datos XML
			var sRowIndex = oRowContext.getPath().split('/').pop();
			var oXMLData = this.oXMLDataByRow[sRowIndex];

			// Verificar si se ha cargado información del XML para esta fila
			if (!oXMLData || !oXMLData.totales) {
				MessageBox.warning("No se ha cargado información del XML para esta fila", {
					title: "Información no disponible",
					actions: [MessageBox.Action.OK],
					onClose: function() {
						// No hacer nada, solo cerrar
					}
				});
				return;
			}

			// Obtener datos del XML
			var oTotales = oXMLData.totales || {};
			var sSubtotal = oTotales.subtotal || "0";
			var sTotal = oTotales.total || "0";
			var sImpuestos = oTotales.impuestos || "0";

			// Formatear valores numéricos (agregar "$" y formato de moneda)
			var formatCurrency = function(sValue) {
				if (!sValue || sValue === "") {
					return "$0.00";
				}
				var nValue = parseFloat(sValue);
				if (isNaN(nValue)) {
					return "$0.00";
				}
				return "$" + nValue.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
			};

			var sFormattedSubtotal = formatCurrency(sSubtotal);
			var sFormattedTotal = formatCurrency(sTotal);
			var sFormattedImpuestos = formatCurrency(sImpuestos);

			// Destruir diálogo anterior si existe
			if (this._oDialogDesglose) {
				this._oDialogDesglose.destroy();
				this._oDialogDesglose = null;
			}

			// Crear input para Propina con validación de máximo 2 decimales
			var oInputPropina = new sap.m.Input({
				id: this.createId("inputPropina"),
				placeholder: "0.00",
				value: "",
				liveChange: function(oEvent) {
					var sValue = oEvent.getParameter("value");
					var oInput = oEvent.getSource();
					
					// Permitir solo números y un punto decimal
					sValue = sValue.replace(/[^\d.]/g, "");
					
					// Validar que solo haya un punto decimal
					var aParts = sValue.split(".");
					if (aParts.length > 2) {
						sValue = aParts[0] + "." + aParts.slice(1).join("");
					}
					
					// Validar máximo 2 decimales
					if (aParts.length === 2 && aParts[1].length > 2) {
						sValue = aParts[0] + "." + aParts[1].substring(0, 2);
					}
					
					// Actualizar valor si cambió
					if (sValue !== oEvent.getParameter("value")) {
						oInput.setValue(sValue);
					}

					// Guardar propina por fila
					var sCurrentRowIndex = (function() {
						try {
							var oSrc = oEvent.getSource();
							var oCtx = oSrc && oSrc.getBindingContext ? oSrc.getBindingContext() : null;
							return oCtx ? oCtx.getPath().split('/').pop() : (this._sCurrentRowIndex !== undefined ? this._sCurrentRowIndex : undefined);
						} catch (e) { return this._sCurrentRowIndex; }
					}).call(this);
					if (sCurrentRowIndex !== undefined) {
						this.oTipByRow[sCurrentRowIndex] = sValue || "0.00";
					}
				}
			});

			// Crear diálogo con los campos solicitados
			this._oDialogDesglose = new sap.m.Dialog({
				title: "Desglose de Importe",
				contentWidth: "450px",
				content: [
					new sap.m.VBox({
						items: [
							// Subtotal (no editable)
							new sap.m.HBox({
						items: [
							new sap.m.Label({
										text: "Subtotal:",
										width: "150px",
										class: "sapUiSmallMarginEnd"
									}),
									new sap.m.Text({
										text: sFormattedSubtotal,
										class: "sapUiSmallMarginStart"
									})
								],
								class: "sapUiSmallMarginBottom"
							}),
							
							// Total (no editable)
							new sap.m.HBox({
								items: [
							new sap.m.Label({
											text: "Total:",
										width: "150px",
										class: "sapUiSmallMarginEnd"
									}),
									new sap.m.Text({
										text: sFormattedTotal,
										class: "sapUiSmallMarginStart"
									})
								],
								class: "sapUiSmallMarginBottom"
							}),
							
							// Propina (editable)
							new sap.m.HBox({
								items: [
									new sap.m.Label({
										text: "Propina:",
										width: "150px",
										class: "sapUiSmallMarginEnd"
									}),
									oInputPropina
								],
								class: "sapUiSmallMarginBottom"
							}),
							
							// Impuestos (no editable)
							new sap.m.HBox({
								items: [
									new sap.m.Label({
										text: "Impuestos:",
										width: "150px",
										class: "sapUiSmallMarginEnd"
									}),
									new sap.m.Text({
										text: sFormattedImpuestos,
										class: "sapUiSmallMarginStart"
									})
								],
								class: "sapUiSmallMarginBottom"
							})
						],
						class: "sapUiMediumMargin"
					})
				],
				beginButton: new sap.m.Button({
					text: "Cerrar",
					type: "Emphasized",
					press: function () {
						this._oDialogDesglose.close();
					}.bind(this)
				}),
				afterClose: function () {
					if (this._oDialogDesglose) {
					this._oDialogDesglose.destroy();
					this._oDialogDesglose = null;
					}
				}.bind(this)
			});

			this._oDialogDesglose.open();
		},

		onOpenPopover: function (oEvent) {
			var that = this;
			
			// Obtener el contexto de la fila seleccionada para obtener el estatus y partner
			var oBindingContext = oEvent.getSource().getBindingContext();
			var oRowData = oBindingContext ? oBindingContext.getObject() : null;
			var sEstatusFila = oRowData ? (oRowData.estatus || "") : "";
			var sPartnerFila = oRowData ? (oRowData.partner || "") : "";
			
			// Obtener el índice de la fila para almacenar datos XML por fila
			var sRowIndex = oBindingContext ? oBindingContext.getPath().split('/').pop() : null;
			this._sCurrentRowIndex = sRowIndex;
			
			// Almacenar el partner para usarlo en la subida de archivos
			this._sCurrentPartner = sPartnerFila;

			if (this._oDialogSubirFactura) {
				// Si el diálogo ya existe, destruirlo primero para evitar duplicidad
				if (this._oDialogSubirFactura.getParent()) {
					this._oDialogSubirFactura.close();
					this._oDialogSubirFactura.destroy();
					this._oDialogSubirFactura = null;
				} else {
				this._oDialogSubirFactura.open();
					// Establecer la fecha actual en el campo "Fecha de carga"
					this.setCurrentDateToFechaCarga();
					// Establecer el estatus de la fila
					this.setEstatusFromRow(sEstatusFila);
					// Almacenar el partner de la fila
					this._sCurrentPartner = sPartnerFila;
					// Deshabilitar el botón "Subir" al abrir el popup
					var oBtnSubir = this.byId("btnSubirFactura");
					if (oBtnSubir) {
						oBtnSubir.setEnabled(false);
					}
				return;
				}
			}

			// Opciones de tipo de gasto
			var aTipoGasto = [
				{ key: "VIATICOS", text: "Viáticos" },
				{ key: "PAPELERIA", text: "Papelería" },
				{ key: "SERVICIOS", text: "Servicios" },
				{ key: "OTROS", text: "Otros" }
			];

			// Países disponibles para "Con factura" (solo México)
			var aPaisesConFactura = [
				{ key: "MX", text: "México" }
			];

			// Países disponibles para "Sin factura" (todos excepto México)
			var aPaisesSinFactura = aPaises.filter(function(pais) {
				return pais.key !== "MX";
			});

			let oRadioButtonGroup;
			let oFileUploaderXML;
			let oComboPais;
			let oInputRFC, oInputTaxID;
			let oComboProveedores;
			let oVBoxComboProveedores;
			let oVBoxInputNombreEmisor;
			let oInputNombreEmisor;
			let oComboCentroCostos;

			this._oDialogSubirFactura = new sap.m.Dialog({
				title: "Subir Factura",
				draggable: true,
				resizable: true,
				contentWidth: "700px",
				contentHeight: "auto",
				content: [
					new sap.m.VBox({
						width: "100%",
						items: [
							// Panel de datos de cabecera
							new sap.m.Panel({
								backgroundDesign: "Translucent",
								width: "100%",
								content: [
									new sap.m.VBox({
										items: [
											new sap.m.HBox({
												items: [
													// RFC (inicialmente visible)
													(oInputRFC = new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "RFC" }),
															new sap.m.Input({ 
																id: that.createId("inputRFC"),
																value: "", 
																editable: false, 
																maxLength: 13 
															})
														],
														class: "sapUiSmallMarginEnd",
														visible: true // visible por default
													})),
													// Tax ID (inicialmente oculto)
													(oInputTaxID = new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Tax ID" }),
															new sap.m.Input({ value: "", editable: true, maxLength: 20, placeholder: "Ingrese Tax ID" })
														],
														class: "sapUiSmallMarginEnd",
														visible: false // oculto por default
													})),
													(oVBoxComboProveedores = new sap.m.VBox({
														id: that.createId("vboxComboProveedores"),
														items: [
															new sap.m.Label({ text: "Proveedores" }),
															(oComboProveedores = new sap.m.ComboBox({
																id: that.createId("comboProveedores"),
																width: "250px",
																placeholder: "Seleccione un proveedor",
																showSecondaryValues: false,
																items: {
																	path: "/proveedores",
																	template: new sap.ui.core.Item({
																		key: "{Proveedor}",
																		text: "{Proveedor}"
																	})
																}
															}))
														],
														class: "sapUiSmallMarginEnd",
														visible: true // visible por defecto
													})),
													// Input para mostrar nombre del emisor del XML (inicialmente oculto)
													(oVBoxInputNombreEmisor = new sap.m.VBox({
														id: that.createId("vboxInputNombreEmisor"),
														items: [
															new sap.m.Label({ text: "Proveedor (del XML)" }),
															new sap.m.Input({ 
																id: that.createId("inputNombreEmisor"),
																width: "250px",
																value: "", 
																editable: false,
																placeholder: "Nombre extraído del XML"
															})
														],
														class: "sapUiSmallMarginEnd",
														visible: false // oculto por defecto
													})),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Centro de Costos" }),
															(oComboCentroCostos = new sap.m.ComboBox({
																id: that.createId("comboCentroCostos"),
																width: "250px",
																placeholder: "Seleccione un centro de costos",
																showSecondaryValues: false,
																items: {
																	path: "/centrosCostos",
																	template: new sap.ui.core.Item({
																		key: "{Ltext}",
																		text: "{Ltext}"
																	})
																}
															}))
														]
													})
												],
												class: "sapUiSmallMarginBottom"
											}),
											// Segunda fila: Monto Total y Estatus
											new sap.m.HBox({
												class: "sapUiSmallMarginTop",
												items: [
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Monto Total" }),
															new sap.m.Input({ 
																id: that.createId("inputMontoTotal"),
																value: "", 
																editable: false 
															})
														],
														class: "sapUiSmallMarginEnd"
													}),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Estatus:" }),
															new sap.m.Input({ 
																id: that.createId("inputEstatus"),
																value: sEstatusFila || "",
																editable: false
															})
														],
														class: "sapUiSmallMarginEnd"
													}),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Fecha de extracto:" }),
															new sap.m.Input({ 
																id: that.createId("inputFechaExtracto"),
																value: "", 
																editable: false 
															})
														],
														class: "sapUiSmallMarginEnd"
													})
												],
												class: "sapUiSmallMarginBottom"
											}),
											// Tercera fila: Fechas del sistema (no editables)
											new sap.m.HBox({
												class: "sapUiSmallMarginTop",
												items: [
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Fecha de carga:" }),
															new sap.m.Input({ 
																id: that.createId("inputFechaCarga"),
																value: "", 
																editable: false 
															})
														],
														class: "sapUiSmallMarginEnd"
													}),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Fecha de documento XML:" }),
															new sap.m.Input({ 
																id: that.createId("inputFechaXML"),
																value: "", 
																editable: false 
															})
														],
														class: "sapUiSmallMarginEnd"
													}),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Fecha de documento PDF:" }),
															new sap.m.Input({ 
																id: that.createId("inputFechaPDF"),
																value: "", 
																editable: true 
															})
														],
														class: "sapUiSmallMarginEnd"
													})
												],
												class: "sapUiSmallMarginBottom"
											})
										],
										class: "sapUiSmallMarginBottom"
									})
								]
							}),
							// Panel de carga de documentos y campos adicionales
							new sap.m.Panel({
								backgroundDesign: "Translucent",
								width: "100%",
								content: [
									new sap.m.VBox({
										alignItems: "Center",
										width: "100%",
										items: [
											// RadioButtonGroup Con factura / Sin factura
											new sap.m.HBox({
												alignItems: "Center",
												class: "sapUiSmallMarginBottom",
												items: [
													new sap.m.Label({
														text: "Con factura / Sin factura",
														width: "180px"
													}),
													(oRadioButtonGroup = new sap.m.RadioButtonGroup({
														id: that.createId("radioFactura"),
														columns: 2,
														selectedIndex: 0,
														buttons: [
															new sap.m.RadioButton({ text: "Con factura", selected: true }),
															new sap.m.RadioButton({ text: "Sin factura" })
														],
														select: function (oEvent) {
															var index = oEvent.getParameter("selectedIndex");
															var bSinFactura = index === 1;
															
															// Con factura: países deshabilitado, XML habilitado, RFC visible, TaxID oculto
															// Sin factura: países habilitado, XML deshabilitado, RFC oculto, TaxID visible
															oFileUploaderXML.setEnabled(!bSinFactura);
															oComboPais.setEnabled(bSinFactura);

															oInputRFC.setVisible(!bSinFactura);
															oInputTaxID.setVisible(bSinFactura);

															// Actualizar la lista de países según la selección
															var aPaisesDisponibles = bSinFactura ? aPaisesSinFactura : aPaisesConFactura;
															oComboPais.removeAllItems();
															aPaisesDisponibles.forEach(function(pais) {
																oComboPais.addItem(new sap.ui.core.Item({
																	key: pais.key,
																	text: pais.text
																}));
															});
															
															// Establecer el país por defecto
															if (bSinFactura) {
																// Para "Sin factura", seleccionar el primer país disponible (que no sea México)
																oComboPais.setSelectedKey(aPaisesSinFactura[0].key);
															} else {
																// Para "Con factura", seleccionar México
																oComboPais.setSelectedKey("MX");
															}
														}
													}))
												]
											}),
											// ComboBox Tipo de gasto
											new sap.m.HBox({
												alignItems: "Center",
												class: "sapUiSmallMarginBottom",
												items: [
													new sap.m.Label({
														text: "Tipo de gasto",
														width: "180px"
													}),
													new sap.m.ComboBox({
														id: that.createId("comboTipoGasto"),
														width: "250px",
														items: aTipoGasto.map(function (oItem) {
															return new sap.ui.core.Item({
																key: oItem.key,
																text: oItem.text
															});
														}),
														selectedKey: "VIATICOS"
													})
												]
											}),
											// ComboBox Países debajo de Tipo de gasto
											new sap.m.HBox({
												alignItems: "Center",
												class: "sapUiSmallMarginBottom",
												items: [
													new sap.m.Label({
														text: "País",
														width: "180px"
													}),
													(oComboPais = new sap.m.ComboBox({
														id: that.createId("comboPais"),
														width: "250px",
														enabled: false, // inicial deshabilitado
														items: aPaisesConFactura.map(function (p) {
															return new sap.ui.core.Item({
																key: p.key,
																text: p.text
															});
														}),
														selectedKey: "MX" // México por defecto
													}))
												]
											}),
											// FileUploaders
											new sap.m.HBox({
												alignItems: "Center",
												class: "sapUiLargeMarginTop sapUiSmallMarginBottom",
												items: [
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Archivo PDF" }),
															new sap.ui.unified.FileUploader({
																id: that.createId("fileUploaderPDF"),
																width: "250px",
																fileType: ["pdf"],
																maximumFileSize: 10,
																placeholder: "Seleccione archivo PDF",
																change: [that.onFilePDFChange, that],
																uploadOnChange: false,
																buttonOnly: false,
																iconOnly: false
															})
														],
														class: "sapUiSmallMarginEnd"
													}),
													new sap.m.VBox({
														items: [
															new sap.m.Label({ text: "Archivo XML" }),
															(oFileUploaderXML = new sap.ui.unified.FileUploader({
																id: that.createId("fileUploaderXML"),
																width: "250px",
																fileType: ["xml"],
																maximumFileSize: 10,
																placeholder: "Seleccione archivo XML",
																change: [that.onFileXMLChange, that],
																uploadOnChange: false,
																buttonOnly: false,
																iconOnly: false
															}))
														]
													})
												]
											}),
											new sap.m.Text({ text: "Máximo de tamaño soportado: 10 MB", class: "sapUiSmallMarginTop sapUiSmallMarginBottom" }),
											new sap.m.Text({ text: "Tamaño subido: 0 Bytes", class: "sapUiSmallMarginBottom", id: that.createId("txtTamanoSubido") })
										],
										class: "sapUiMediumMargin"
									})
								]
							})
						],
						class: "sapUiMediumMargin"
					})
				],
				beginButton: new sap.m.Button({
					text: "Subir",
					type: "Emphasized",
					enabled: false, // Inicialmente deshabilitado
					id: that.createId("btnSubirFactura"),
					press: function () {
						that.onUploadFactura();
					}
				}),
				endButton: new sap.m.Button({
					text: "Cerrar",
					press: function () {
						that._oDialogSubirFactura.close();
					}
				}),
				afterClose: function () {
					// Limpiar los campos de archivos
					that.clearFileUploaders();
					// Deshabilitar el botón "Subir" al cerrar el popup
					var oBtnSubir = that.byId("btnSubirFactura");
					if (oBtnSubir) {
						oBtnSubir.setEnabled(false);
					}
					// Destruir el diálogo para evitar duplicidad de objetos
					if (that._oDialogSubirFactura) {
						that._oDialogSubirFactura.destroy();
						that._oDialogSubirFactura = null;
					}
				}
			});

			this._oDialogSubirFactura.open();
			
			// Establecer la fecha actual en el campo "Fecha de carga"
			this.setCurrentDateToFechaCarga();
			
			// Establecer el estatus de la fila
			this.setEstatusFromRow(sEstatusFila);
			
			// Almacenar el partner de la fila
			this._sCurrentPartner = sPartnerFila;
			
			// Cargar proveedores del servicio OData
			this.loadProveedores();
			
			// Cargar centros de costos del servicio OData
			this.loadCentrosCostos();
		},

		/**
		 * Establece el valor del campo Estatus desde la fila seleccionada
		 */
		setEstatusFromRow: function(sEstatus) {
			try {
				var oInputEstatus = this.byId("inputEstatus");
				if (oInputEstatus) {
					oInputEstatus.setValue(sEstatus || "");
				}
			} catch (oError) {
				console.error("Error al establecer el estatus:", oError);
			}
		},

		/**
		 * Establece la fecha actual en el campo "Fecha de carga"
		 */
		setCurrentDateToFechaCarga: function() {
			try {
				var oInputFechaCarga = this.byId("inputFechaCarga");
				if (oInputFechaCarga) {
					// Obtener la fecha actual
					var oFechaActual = new Date();
					
					// Formatear la fecha en formato mexicano (dd/mm/yyyy)
					var sFechaFormateada = oFechaActual.toLocaleDateString('es-MX');
					
					oInputFechaCarga.setValue(sFechaFormateada);
				}
			} catch (oError) {
				console.error("Error al establecer fecha de carga:", oError);
			}
		},

		/**
		 * Carga los proveedores desde el servicio OData
		 */
		loadProveedores: function() {
			var that = this;
			var sServiceUrl = "/sap/opu/odata/sap/ZSB_PROVEEDORES/Proveedores?$format=json";
			
			// Realizar la llamada al servicio OData
			$.ajax({
				url: sServiceUrl,
				method: "GET",
				dataType: "json",
				success: function(oData) {
					that.handleProveedoresSuccess(oData);
				},
				error: function(oError) {
					that.handleProveedoresError(oError);
				}
			});
		},

		/**
		 * Maneja la respuesta exitosa del servicio de proveedores
		 */
		handleProveedoresSuccess: function(oData) {
			try {
				// Extraer los proveedores de la respuesta
				var aProveedores = [];
				if (oData && oData.d && oData.d.results) {
					aProveedores = oData.d.results.map(function(oProveedor) {
						return {
							Proveedor: oProveedor.Proveedor
						};
					});
				}
				
				// Crear un modelo temporal para los proveedores
				var oProveedoresModel = new sap.ui.model.json.JSONModel({
					proveedores: aProveedores
				});
				
				// Obtener el ComboBox de proveedores y asignar el modelo
				var oComboProveedores = this.byId("comboProveedores");
				if (oComboProveedores) {
					oComboProveedores.setModel(oProveedoresModel);
					sap.m.MessageToast.show("Proveedores cargados: " + aProveedores.length);
				}
				
			} catch (oError) {
				console.error("Error al procesar proveedores:", oError);
				sap.m.MessageToast.show("Error al procesar los proveedores");
			}
		},

		/**
		 * Maneja los errores del servicio de proveedores
		 */
		handleProveedoresError: function(oError) {
			console.error("Error al cargar proveedores:", oError);
			sap.m.MessageToast.show("Error al cargar los proveedores del servicio");
			
			// Cargar proveedores de prueba en caso de error
			this.loadProveedoresFallback();
		},

		/**
		 * Carga proveedores de prueba en caso de error del servicio
		 */
		loadProveedoresFallback: function() {
			var aProveedoresFallback = [
				{ Proveedor: "AEROMEXICO" },
				{ Proveedor: "CFE" },
				{ Proveedor: "FACEBOOK" },
				{ Proveedor: "GOOGLE" },
				{ Proveedor: "MICROSOFT" }
			];
			
			var oProveedoresModel = new sap.ui.model.json.JSONModel({
				proveedores: aProveedoresFallback
			});
			
			var oComboProveedores = this.byId("comboProveedores");
			if (oComboProveedores) {
				oComboProveedores.setModel(oProveedoresModel);
				sap.m.MessageToast.show("Proveedores de prueba cargados");
			}
		},

		/**
		 * Carga los centros de costos desde el servicio OData
		 */
		loadCentrosCostos: function() {
			var that = this;
			var sServiceUrl = "/sap/opu/odata/sap/ZSB_PROVEEDORES/Cecos?$format=json";
			
			// Realizar la llamada al servicio OData
			$.ajax({
				url: sServiceUrl,
				method: "GET",
				dataType: "json",
				success: function(oData) {
					that.handleCentrosCostosSuccess(oData);
				},
				error: function(oError) {
					that.handleCentrosCostosError(oError);
				}
			});
		},

		/**
		 * Maneja la respuesta exitosa del servicio de centros de costos
		 */
		handleCentrosCostosSuccess: function(oData) {
			try {
				// Extraer los centros de costos de la respuesta
				var aCentrosCostos = [];
				if (oData && oData.d && oData.d.results) {
					aCentrosCostos = oData.d.results.map(function(oCentroCosto) {
						return {
							Ltext: oCentroCosto.Ltext
						};
					});
				}
				
				// Crear un modelo temporal para los centros de costos
				var oCentrosCostosModel = new sap.ui.model.json.JSONModel({
					centrosCostos: aCentrosCostos
				});
				
				// Obtener el ComboBox de centros de costos y asignar el modelo
				var oComboCentroCostos = this.byId("comboCentroCostos");
				if (oComboCentroCostos) {
					oComboCentroCostos.setModel(oCentrosCostosModel);
					sap.m.MessageToast.show("Centros de costos cargados: " + aCentrosCostos.length);
				}
				
			} catch (oError) {
				console.error("Error al procesar centros de costos:", oError);
				sap.m.MessageToast.show("Error al procesar los centros de costos");
			}
		},

		/**
		 * Maneja los errores del servicio de centros de costos
		 */
		handleCentrosCostosError: function(oError) {
			console.error("Error al cargar centros de costos:", oError);
			sap.m.MessageToast.show("Error al cargar los centros de costos del servicio");
			
			// Cargar centros de costos de prueba en caso de error
			this.loadCentrosCostosFallback();
		},

		/**
		 * Carga centros de costos de prueba en caso de error del servicio
		 */
		loadCentrosCostosFallback: function() {
			var aCentrosCostosFallback = [
				{ Ltext: "CC001 - Administración" },
				{ Ltext: "CC002 - Ventas" },
				{ Ltext: "CC003 - Producción" },
				{ Ltext: "CC004 - Marketing" },
				{ Ltext: "CC005 - Recursos Humanos" }
			];
			
			var oCentrosCostosModel = new sap.ui.model.json.JSONModel({
				centrosCostos: aCentrosCostosFallback
			});
			
			var oComboCentroCostos = this.byId("comboCentroCostos");
			if (oComboCentroCostos) {
				oComboCentroCostos.setModel(oCentrosCostosModel);
				sap.m.MessageToast.show("Centros de costos de prueba cargados");
			}
		},

		onFilePDFChange: function (oEvent) {
			var oFileUploader = oEvent.getSource();
			var sFileName = oFileUploader.getValue();
			
			if (sFileName) {
				// Obtener el archivo del input HTML subyacente
				var oFileInput = oFileUploader.getDomRef("fu");
				if (oFileInput && oFileInput.files && oFileInput.files.length > 0) {
					var oFile = oFileInput.files[0];
					var iFileSize = oFile.size;
					
					// Almacenar el archivo PDF para la subida posterior
					this._oSelectedPDFFile = oFile;
					this._sSelectedPDFFileName = sFileName;
					
					// Mostrar información del archivo
					sap.m.MessageToast.show("Archivo PDF cargado: " + sFileName + " (" + (iFileSize / 1024).toFixed(2) + " KB)");
					
					// Aquí puedes agregar lógica adicional para procesar el PDF
					// Por ejemplo, validaciones, conversión, etc.
				} else {
					sap.m.MessageToast.show("No se pudo acceder al archivo PDF seleccionado");
				}
			}
		},

		onFileXMLChange: function (oEvent) {
			var oFileUploader = oEvent.getSource();
			var sFileName = oFileUploader.getValue();
			
			if (sFileName) {
				// Obtener el archivo del input HTML subyacente
				var oFileInput = oFileUploader.getDomRef("fu");
				if (oFileInput && oFileInput.files && oFileInput.files.length > 0) {
					var oFile = oFileInput.files[0];
					var iFileSize = oFile.size;
					
					// Almacenar el archivo XML para la subida posterior
					this._oSelectedXMLFile = oFile;
					this._sSelectedXMLFileName = sFileName;
					
					// Mostrar información del archivo
					sap.m.MessageToast.show("Archivo XML cargado: " + sFileName + " (" + (iFileSize / 1024).toFixed(2) + " KB)");
					
					// Leer el contenido del archivo XML
					var that = this;
					var oReader = new FileReader();
					oReader.onload = function(oEvent) {
						var sXMLContent = oEvent.target.result;
						that.processXMLContent(sXMLContent, sFileName);
					};
					oReader.onerror = function() {
						sap.m.MessageToast.show("Error al leer el archivo XML");
					};
					oReader.readAsText(oFile);
				} else {
					sap.m.MessageToast.show("No se pudo acceder al archivo seleccionado");
				}
			}
		},

		/**
		 * Procesa el contenido XML y extrae los datos relevantes
		 */
		processXMLContent: function(sXMLContent, sFileName) {
			try {
				// Crear un parser XML
				var oParser = new DOMParser();
				var oXMLDoc = oParser.parseFromString(sXMLContent, "text/xml");
				
				// Verificar si hay errores de parsing
				var oParseError = oXMLDoc.getElementsByTagName("parsererror")[0];
				if (oParseError) {
					sap.m.MessageToast.show("Error al parsear el XML: " + oParseError.textContent);
					return;
				}
				
				// Extraer datos del XML (ejemplo para CFDI mexicano)
				var oXMLData = this.extractXMLData(oXMLDoc);
				
				// Mostrar los datos extraídos
				this.showXMLDataDialog(oXMLData, sFileName);
				
			} catch (oError) {
				sap.m.MessageToast.show("Error al procesar el XML: " + oError.message);
			}
		},

		/**
		 * Extrae los datos relevantes del XML
		 */
		extractXMLData: function(oXMLDoc) {
			var oData = {
				fileName: "",
				emisor: {},
				receptor: {},
				factura: {},
				totales: {},
				conceptos: []
			};
			
			try {
				// Para CFDI (Comprobante Fiscal Digital por Internet) de México
				// Buscar el elemento raíz
				var oComprobante = oXMLDoc.documentElement;
				if (oComprobante) {
					oData.factura.serie = oComprobante.getAttribute("Serie") || "";
					oData.factura.folio = oComprobante.getAttribute("Folio") || "";
					oData.factura.fecha = oComprobante.getAttribute("Fecha") || "";
					oData.factura.tipoComprobante = oComprobante.getAttribute("TipoDeComprobante") || "";
					oData.factura.moneda = oComprobante.getAttribute("Moneda") || "";
					oData.factura.tipoCambio = oComprobante.getAttribute("TipoCambio") || "";
					oData.factura.version = oComprobante.getAttribute("Version") || "";
					
					// Extraer totales directamente del elemento raíz
					oData.totales.subtotal = oComprobante.getAttribute("SubTotal") || "";
					oData.totales.total = oComprobante.getAttribute("Total") || "";
					oData.totales.descuento = oComprobante.getAttribute("Descuento") || "";
				}
				
				// Extraer impuestos de cfdi:Impuestos
				var oImpuestos = oXMLDoc.getElementsByTagName("cfdi:Impuestos")[0];
				if (!oImpuestos) {
					// Fallback: buscar sin namespace
					oImpuestos = oXMLDoc.getElementsByTagName("Impuestos")[0];
				}
				if (oImpuestos) {
					oData.totales.impuestos = oImpuestos.getAttribute("TotalImpuestosTrasladados") || "";
				}
				
				// Emisor - buscar con namespace cfdi
				var oEmisor = oXMLDoc.getElementsByTagName("cfdi:Emisor")[0];
				if (!oEmisor) {
					// Fallback: buscar sin namespace
					oEmisor = oXMLDoc.getElementsByTagName("Emisor")[0];
				}
				if (oEmisor) {
					oData.emisor.rfc = oEmisor.getAttribute("Rfc") || "";
					oData.emisor.nombre = oEmisor.getAttribute("Nombre") || "";
					oData.emisor.regimenFiscal = oEmisor.getAttribute("RegimenFiscal") || "";
				}
				
				// Receptor - buscar con namespace cfdi
				var oReceptor = oXMLDoc.getElementsByTagName("cfdi:Receptor")[0];
				if (!oReceptor) {
					// Fallback: buscar sin namespace
					oReceptor = oXMLDoc.getElementsByTagName("Receptor")[0];
				}
				if (oReceptor) {
					oData.receptor.rfc = oReceptor.getAttribute("Rfc") || "";
					oData.receptor.nombre = oReceptor.getAttribute("Nombre") || "";
					oData.receptor.usoCFDI = oReceptor.getAttribute("UsoCFDI") || "";
				}
				
				
				// Conceptos - buscar con namespace cfdi
				var aConceptos = oXMLDoc.getElementsByTagName("cfdi:Concepto");
				if (aConceptos.length === 0) {
					// Fallback: buscar sin namespace
					aConceptos = oXMLDoc.getElementsByTagName("Concepto");
				}
				for (var i = 0; i < aConceptos.length; i++) {
					var oConcepto = aConceptos[i];
					oData.conceptos.push({
						cantidad: oConcepto.getAttribute("Cantidad") || "",
						unidad: oConcepto.getAttribute("Unidad") || "",
						descripcion: oConcepto.getAttribute("Descripcion") || "",
						valorUnitario: oConcepto.getAttribute("ValorUnitario") || "",
						importe: oConcepto.getAttribute("Importe") || ""
					});
				}
				
				// Extraer UUID del TimbreFiscalDigital
				var oTimbreFiscal = oXMLDoc.getElementsByTagName("tfd:TimbreFiscalDigital")[0];
				if (!oTimbreFiscal) {
					// Fallback: buscar sin namespace
					oTimbreFiscal = oXMLDoc.getElementsByTagName("TimbreFiscalDigital")[0];
				}
				if (oTimbreFiscal) {
					oData.uuid = oTimbreFiscal.getAttribute("UUID") || "";
				}
				
			} catch (oError) {
				console.error("Error al extraer datos del XML:", oError);
			}
			
			return oData;
		},

		/**
		 * Llena los campos del popup con los datos extraídos del XML
		 */
		fillPopupFieldsFromXML: function(oXMLData) {
			try {
				// Llenar campo RFC con el RFC del Emisor
				if (oXMLData.emisor && oXMLData.emisor.rfc) {
					var oInputRFC = this.byId("inputRFC");
					if (oInputRFC) {
						oInputRFC.setValue(oXMLData.emisor.rfc);
					}
				}
				
				// Llenar campo Monto Total con el Total del XML
				if (oXMLData.totales && oXMLData.totales.total) {
					var oInputMontoTotal = this.byId("inputMontoTotal");
					if (oInputMontoTotal) {
						oInputMontoTotal.setValue("$" + oXMLData.totales.total);
					}
				}
				
				// Llenar campo Fecha de documento XML con la Fecha del XML
				if (oXMLData.factura && oXMLData.factura.fecha) {
					var oInputFechaXML = this.byId("inputFechaXML");
					if (oInputFechaXML) {
						// Formatear la fecha si es necesario
						var sFecha = oXMLData.factura.fecha;
						// Si la fecha tiene formato ISO (2025-09-25T09:57:45), convertir a formato más legible
						if (sFecha.includes('T')) {
							var oFecha = new Date(sFecha);
							if (!isNaN(oFecha.getTime())) {
								sFecha = oFecha.toLocaleDateString('es-MX') + ' ' + oFecha.toLocaleTimeString('es-MX', {hour: '2-digit', minute: '2-digit'});
							}
						}
						oInputFechaXML.setValue(sFecha);
					}
				}
				
				// Manejar el nombre del emisor y mostrar/ocultar campos de proveedor
				this.handleProveedorFromXML(oXMLData);
				
				// Validar RFC del emisor y consultar servicio OData
				this.validateRFCEmisorAndConsultService(oXMLData);
				
				// Habilitar el botón "Subir" cuando se cargan datos exitosamente del XML
				var oBtnSubir = this.byId("btnSubirFactura");
				if (oBtnSubir) {
					oBtnSubir.setEnabled(true);
				}
				
				// Mostrar mensaje de confirmación
				sap.m.MessageToast.show("Campos del formulario actualizados con datos del XML");
				
			} catch (oError) {
				console.error("Error al llenar campos del popup:", oError);
				sap.m.MessageToast.show("Error al actualizar campos del formulario");
				// Mantener el botón deshabilitado si hay error
				var oBtnSubir = this.byId("btnSubirFactura");
				if (oBtnSubir) {
					oBtnSubir.setEnabled(false);
				}
			}
		},

		/**
		 * Maneja la lógica de mostrar/ocultar campos de proveedor según el XML
		 */
		handleProveedorFromXML: function(oXMLData) {
			try {
				// Obtener los VBox que contienen los campos
				var oVBoxComboProveedores = this.byId("vboxComboProveedores");
				var oVBoxInputNombreEmisor = this.byId("vboxInputNombreEmisor");
				var oInputNombreEmisor = this.byId("inputNombreEmisor");
				
				console.log("Datos del emisor:", oXMLData.emisor);
				console.log("Nombre del emisor:", oXMLData.emisor ? oXMLData.emisor.nombre : "No hay emisor");
				
				// Verificar si hay nombre del emisor en el XML
				if (oXMLData.emisor && oXMLData.emisor.nombre && oXMLData.emisor.nombre.trim() !== "") {
					// Hay nombre del emisor: ocultar dropdown, mostrar input
					console.log("Mostrando input con nombre:", oXMLData.emisor.nombre);
					
					if (oVBoxComboProveedores) {
						oVBoxComboProveedores.setVisible(false);
						console.log("VBox Combo Proveedores ocultado");
					}
					if (oVBoxInputNombreEmisor) {
						oVBoxInputNombreEmisor.setVisible(true);
						console.log("VBox Input Nombre Emisor mostrado");
					}
					if (oInputNombreEmisor) {
						oInputNombreEmisor.setValue(oXMLData.emisor.nombre);
						console.log("Valor establecido en input:", oXMLData.emisor.nombre);
					}
				} else {
					// No hay nombre del emisor: mostrar dropdown, ocultar input
					console.log("Mostrando dropdown de proveedores");
					
					if (oVBoxComboProveedores) {
						oVBoxComboProveedores.setVisible(true);
						console.log("VBox Combo Proveedores mostrado");
					}
					if (oVBoxInputNombreEmisor) {
						oVBoxInputNombreEmisor.setVisible(false);
						console.log("VBox Input Nombre Emisor ocultado");
					}
					if (oInputNombreEmisor) {
						oInputNombreEmisor.setValue("");
						console.log("Input limpiado");
					}
				}
			} catch (oError) {
				console.error("Error al manejar proveedor del XML:", oError);
			}
		},

		/**
		 * Valida el RFC del emisor y consulta el servicio OData
		 */
		validateRFCEmisorAndConsultService: function(oXMLData) {
			try {
				// Verificar si el XML tiene RFC Emisor
				if (!oXMLData.emisor || !oXMLData.emisor.rfc || oXMLData.emisor.rfc.trim() === "") {
					// No hay RFC Emisor, mostrar mensaje de error
					sap.m.MessageBox.error("El documento no cuenta con RFC Emisor. No se puede continuar con el proceso.");
					return;
				}
				
				// Extraer datos necesarios para la consulta
				var sUuid = this.extractUuidFromXML(oXMLData);
				var sRfcEmisor = oXMLData.emisor.rfc;
				var sRfcReceptor = oXMLData.receptor ? oXMLData.receptor.rfc : "";
				var sTotal = oXMLData.totales ? oXMLData.totales.total : "";
				var sEf = "4onzFw=="; // Constante
				
				console.log("Datos para consulta:", {
					uuid: sUuid,
					rfcEmisor: sRfcEmisor,
					rfcReceptor: sRfcReceptor,
					total: sTotal,
					ef: sEf
				});
				
				// Construir URL del servicio OData
				var sServiceUrl = "/sap/opu/odata/sap/ZGW_CARDS_SRV/CardCfdiConsultaSet?" +
					"$filter=uuid%20eq%20%27" + encodeURIComponent(sUuid) + "%27%20and%20" +
					"rfcEmisor%20eq%20%27" + encodeURIComponent(sRfcEmisor) + "%27%20and%20" +
					"rfcReceptor%20eq%20%27" + encodeURIComponent(sRfcReceptor) + "%27%20and%20" +
					"total%20eq%20%27" + encodeURIComponent(sTotal) + "%27%20and%20" +
					"ef%20eq%20%27" + encodeURIComponent(sEf) + "%27" +
					"&$expand=CardCfdiRespuesta&$format=json";
				
				console.log("URL del servicio:", sServiceUrl);
				
				// Realizar la consulta al servicio OData
				this.consultCardCfdiService(sServiceUrl);
				
			} catch (oError) {
				console.error("Error al validar RFC Emisor:", oError);
				sap.m.MessageBox.error("Error al validar el RFC del emisor: " + oError.message);
			}
		},

		/**
		 * Extrae el UUID del XML (del TimbreFiscalDigital)
		 */
		extractUuidFromXML: function(oXMLData) {
			try {
				// El UUID ya fue extraído en extractXMLData
				if (oXMLData.uuid && oXMLData.uuid.trim() !== "") {
					return oXMLData.uuid;
				}
				
				// Si no hay UUID, mostrar error
				sap.m.MessageBox.error("El documento no cuenta con UUID válido en el TimbreFiscalDigital.");
				return "";
			} catch (oError) {
				console.error("Error al extraer UUID:", oError);
				return "";
			}
		},

		/**
		 * Consulta el servicio CardCfdi
		 */
		consultCardCfdiService: function(sServiceUrl) {
			var that = this;
			
			// Mostrar indicador de carga
			sap.m.MessageToast.show("Consultando validación del CFDI...");
			
			// Realizar la llamada al servicio OData
			$.ajax({
				url: sServiceUrl,
				method: "GET",
				dataType: "json",
				success: function(oData) {
					that.handleCardCfdiServiceSuccess(oData);
				},
				error: function(oError) {
					that.handleCardCfdiServiceError(oError);
				}
			});
		},

		/**
		 * Maneja la respuesta exitosa del servicio CardCfdi
		 */
		handleCardCfdiServiceSuccess: function(oData) {
			try {
				console.log("Respuesta del servicio CardCfdi:", oData);
				
				if (oData && oData.d && oData.d.results && oData.d.results.length > 0) {
					var oResult = oData.d.results[0];
					var oRespuesta = oResult.CardCfdiRespuesta;
					
					if (oRespuesta) {
						// Actualizar el diálogo existente con los datos de respuesta
						this.updateXMLDialogWithValidation(oRespuesta);
					} else {
						this.updateXMLDialogWithError("No se encontró información de respuesta en el servicio.");
					}
				} else {
					this.updateXMLDialogWithError("No se encontraron resultados en la consulta del servicio.");
				}
			} catch (oError) {
				console.error("Error al procesar respuesta del servicio:", oError);
				this.updateXMLDialogWithError("Error al procesar la respuesta del servicio: " + oError.message);
			}
		},

		/**
		 * Maneja los errores del servicio CardCfdi
		 */
		handleCardCfdiServiceError: function(oError) {
			console.error("Error en servicio CardCfdi:", oError);
			this.updateXMLDialogWithError("Error al consultar el servicio de validación: " + (oError.responseText || oError.message));
		},

		/**
		 * Actualiza el diálogo del XML con la información de validación
		 */
		updateXMLDialogWithValidation: function(oRespuesta) {
			try {
				// Ocultar el BusyIndicator
				var oBusyIndicator = this.byId("busyIndicatorValidation");
				if (oBusyIndicator) {
					oBusyIndicator.setVisible(false);
				}
				
				// Mostrar los resultados de validación
				var oValidationResults = this.byId("validationResults");
				if (oValidationResults) {
					oValidationResults.setVisible(true);
					
					// Actualizar los textos con la información de validación
					var oTextCodigoEstatus = this.byId("textCodigoEstatus");
					var oTextEstadoCFDI = this.byId("textEstadoCFDI");
					var oTextEsCancelable = this.byId("textEsCancelable");
					var oTextValidacionEF = this.byId("textValidacionEF");
					
					if (oTextCodigoEstatus) {
						oTextCodigoEstatus.setText("Código de Estatus: " + (oRespuesta.CodigoEstatus || "No disponible"));
					}
					if (oTextEstadoCFDI) {
						oTextEstadoCFDI.setText("Estado CFDI: " + (oRespuesta.EstadoCFDI || "No disponible"));
					}
					if (oTextEsCancelable) {
						oTextEsCancelable.setText("Es Cancelable: " + (oRespuesta.EsCancelable || "No disponible"));
					}
					if (oTextValidacionEF) {
						oTextValidacionEF.setText("Validación EF: " + (oRespuesta.ValidacionEF || "No disponible"));
					}
				}
			} catch (oError) {
				console.error("Error al actualizar diálogo con validación:", oError);
			}
		},

		/**
		 * Actualiza el diálogo del XML con un mensaje de error
		 */
		updateXMLDialogWithError: function(sErrorMessage) {
			try {
				// Ocultar el BusyIndicator
				var oBusyIndicator = this.byId("busyIndicatorValidation");
				if (oBusyIndicator) {
					oBusyIndicator.setVisible(false);
				}
				
				// Mostrar los resultados de validación con el error
				var oValidationResults = this.byId("validationResults");
				if (oValidationResults) {
					oValidationResults.setVisible(true);
					
					// Limpiar los textos y mostrar solo el error
					var oTextCodigoEstatus = this.byId("textCodigoEstatus");
					var oTextEstadoCFDI = this.byId("textEstadoCFDI");
					var oTextEsCancelable = this.byId("textEsCancelable");
					var oTextValidacionEF = this.byId("textValidacionEF");
					
					if (oTextCodigoEstatus) {
						oTextCodigoEstatus.setText("Error: " + sErrorMessage);
					}
					if (oTextEstadoCFDI) {
						oTextEstadoCFDI.setVisible(false);
					}
					if (oTextEsCancelable) {
						oTextEsCancelable.setVisible(false);
					}
					if (oTextValidacionEF) {
						oTextValidacionEF.setVisible(false);
					}
				}
			} catch (oError) {
				console.error("Error al actualizar diálogo con error:", oError);
			}
		},

		/**
		 * Muestra un diálogo con la respuesta del servicio CardCfdi
		 */
		showCardCfdiResponseDialog: function(oRespuesta) {
			var that = this;
			
			// Crear contenido del diálogo
			var aContent = [
				new sap.m.VBox({
					items: [
						new sap.m.Label({
							text: "Resultado de la Validación del CFDI",
							class: "sapUiSmallMarginBottom"
						}),
						new sap.m.Panel({
							headerText: "Información de Validación",
							content: [
								new sap.m.VBox({
									items: [
										new sap.m.Text({ 
											text: "Código de Estatus: " + (oRespuesta.CodigoEstatus || "No disponible")
										}),
										new sap.m.Text({ 
											text: "Estado CFDI: " + (oRespuesta.EstadoCFDI || "No disponible")
										}),
										new sap.m.Text({ 
											text: "Es Cancelable: " + (oRespuesta.EsCancelable || "No disponible")
										}),
										new sap.m.Text({ 
											text: "Validación EF: " + (oRespuesta.ValidacionEF || "No disponible")
										})
									],
									class: "sapUiSmallMargin"
								})
							]
						})
					]
				})
			];
			
			// Crear el diálogo
			var oDialog = new sap.m.Dialog({
				title: "Validación de CFDI",
				content: aContent,
				beginButton: new sap.m.Button({
					text: "Cerrar",
					press: function() {
						oDialog.close();
					}
				}),
				afterClose: function() {
					oDialog.destroy();
				}
			});
			
			// Mostrar el diálogo
			oDialog.open();
		},

		/**
		 * Muestra un diálogo con los datos extraídos del XML y llena los campos del popup
		 */
		showXMLDataDialog: function(oXMLData, sFileName) {
			var that = this;
			
			// Llenar campos del popup con los datos extraídos del XML
			this.fillPopupFieldsFromXML(oXMLData);
			
			// Almacenar los datos del XML para usar en la validación (mantener compatibilidad)
			this.oCurrentXMLData = oXMLData;
			this.sCurrentFileName = sFileName;
			
			// Almacenar los datos XML por fila si hay un índice de fila actual
			if (this._sCurrentRowIndex !== null && this._sCurrentRowIndex !== undefined) {
				this.oXMLDataByRow[this._sCurrentRowIndex] = oXMLData;
				console.log("XML almacenado para fila:", this._sCurrentRowIndex, oXMLData);
			}
			
			// Crear contenido del diálogo
			var aContent = [
				new sap.m.VBox({
					items: [
						new sap.m.Label({
							text: "Archivo: " + sFileName,
							class: "sapUiSmallMarginBottom"
						}),
						new sap.m.Label({
							text: "Datos extraídos del XML:",
							class: "sapUiSmallMarginBottom"
						})
					]
				})
			];
			
			// Agregar información de la factura
			if (oXMLData.factura.serie || oXMLData.factura.folio) {
				aContent.push(new sap.m.Panel({
					headerText: "Información de la Factura",
					headerToolbar: new sap.m.Toolbar({
						content: [
							new sap.m.Title({
								text: "Información de la Factura",
								titleStyle: "H6"
							}),
							new sap.m.ToolbarSpacer(),
							new sap.ui.core.Icon({
								src: "sap-icon://document-text",
								size: "1.5rem",
								class: "sapUiSmallMarginEnd"
							})
						]
					}),
					content: [
						new sap.m.VBox({
							items: [
								new sap.m.Text({ text: "Serie: " + oXMLData.factura.serie }),
								new sap.m.Text({ text: "Folio: " + oXMLData.factura.folio }),
								new sap.m.Text({ text: "Fecha: " + oXMLData.factura.fecha }),
								new sap.m.Text({ text: "Tipo: " + oXMLData.factura.tipoComprobante }),
								new sap.m.Text({ text: "Moneda: " + oXMLData.factura.moneda }),
								new sap.m.Text({ text: "Emisor RFC: " + oXMLData.emisor.rfc }),
								new sap.m.Text({ text: "SubTotal: $" + (oXMLData.totales.subtotal || "0") }),
								new sap.m.Text({ text: "Total: $" + (oXMLData.totales.total || "0") })
							],
							class: "sapUiSmallMargin"
						})
					]
				}));
			}
			
			// Agregar información del emisor
			if (oXMLData.emisor.rfc) {
				aContent.push(new sap.m.Panel({
					headerText: "Emisor",
					headerToolbar: new sap.m.Toolbar({
						content: [
							new sap.m.Title({
								text: "Emisor",
								titleStyle: "H6"
							}),
							new sap.m.ToolbarSpacer(),
							new sap.ui.core.Icon({
								src: "sap-icon://business-card",
								size: "1.5rem",
								class: "sapUiSmallMarginEnd"
							})
						]
					}),
					content: [
						new sap.m.VBox({
							items: [
								new sap.m.Text({ text: "RFC: " + oXMLData.emisor.rfc }),
								new sap.m.Text({ text: "Nombre: " + oXMLData.emisor.nombre }),
								new sap.m.Text({ text: "Régimen Fiscal: " + oXMLData.emisor.regimenFiscal })
							],
							class: "sapUiSmallMargin"
						})
					]
				}));
			}
			
			// Agregar información del receptor
			if (oXMLData.receptor.rfc) {
				aContent.push(new sap.m.Panel({
					headerText: "Receptor",
					headerToolbar: new sap.m.Toolbar({
						content: [
							new sap.m.Title({
								text: "Receptor",
								titleStyle: "H6"
							}),
							new sap.m.ToolbarSpacer(),
							new sap.ui.core.Icon({
								src: "sap-icon://person-placeholder",
								size: "1.5rem",
								class: "sapUiSmallMarginEnd"
							})
						]
					}),
					content: [
						new sap.m.VBox({
							items: [
								new sap.m.Text({ text: "RFC: " + oXMLData.receptor.rfc }),
								new sap.m.Text({ text: "Nombre: " + oXMLData.receptor.nombre }),
								new sap.m.Text({ text: "Uso CFDI: " + oXMLData.receptor.usoCFDI })
							],
							class: "sapUiSmallMargin"
						})
					]
				}));
			}
			
			// Agregar sección de validación del CFDI
			var oValidationPanel = new sap.m.Panel({
				headerText: "Validación de CFDI",
				headerToolbar: new sap.m.Toolbar({
					content: [
						new sap.m.Title({
							text: "Validación de CFDI",
							titleStyle: "H6"
						}),
						new sap.m.ToolbarSpacer(),
						new sap.ui.core.Icon({
							src: "sap-icon://validate",
							size: "1.5rem",
							class: "sapUiSmallMarginEnd"
						})
					]
				}),
				content: [
					new sap.m.VBox({
						items: [
							new sap.m.BusyIndicator({
								id: that.createId("busyIndicatorValidation"),
								text: "Validación de CFDI",
								visible: true,
								class: "sapUiSmallMargin"
							}),
							new sap.m.VBox({
								id: that.createId("validationResults"),
								visible: false,
								items: [
									new sap.m.Text({ 
										id: that.createId("textCodigoEstatus"),
										text: "Código de Estatus: " 
									}),
									new sap.m.Text({ 
										id: that.createId("textEstadoCFDI"),
										text: "Estado CFDI: " 
									}),
									new sap.m.Text({ 
										id: that.createId("textEsCancelable"),
										text: "Es Cancelable: " 
									}),
									new sap.m.Text({ 
										id: that.createId("textValidacionEF"),
										text: "Validación EF: " 
									})
								],
								class: "sapUiSmallMargin"
							})
						]
					})
				]
			});
			
			aContent.push(oValidationPanel);
			
			// Crear y mostrar el diálogo
			var oDialog = new sap.m.Dialog({
				title: "Datos del XML",
				contentWidth: "600px",
				contentHeight: "500px",
				content: aContent,
				beginButton: new sap.m.Button({
					text: "Cerrar",
					type: "Emphasized",
					press: function() {
						oDialog.close();
					}
				}),
				afterClose: function() {
					oDialog.destroy();
				}
			});
			
			oDialog.open();
		},

		onUploadFactura: function () {
			var that = this;
			
			try {
				// Mostrar indicador de carga
				MessageToast.show("Enviando factura...");
				
				// Obtener datos del XML (si está disponible)
				var oXMLData = this.oCurrentXMLData || {};
				
				// Obtener datos del popup
				var oPopupData = this.getPopupData();
				
				// Obtener datos del sistema
				var oSystemData = this.getSystemData();
				
				// Construir datos para envío
				var oDataToSend = this.buildDataToSend(oXMLData, oPopupData, oSystemData);
				
				console.log("Datos a enviar:", oDataToSend);
				
				
				// Configurar headers del modelo como en el ejemplo
				oModelcards.setHeaders({
					"Content-Type": "application/json; charset=utf-8",
					"Accept": "application/json"
				});
				
				// Usar oModel.create() como en el ejemplo
				oModelcards.create("/MovimientosSet", oDataToSend, {
					success: function(oResponse) {
						that.handleUploadSuccess(oResponse);
					},
					error: function(oError) {
						that.handleUploadError(oError);
					}
				});
				
			} catch (oError) {
				console.error("Error al enviar factura:", oError);
				var sErrorMessage = oError.message || oError.toString() || "Error desconocido";
				sap.m.MessageBox.error("Error al enviar la factura: " + sErrorMessage);
			}
		},

		/**
		 * Elimina los datos XML de una fila específica
		 */
		onDeleteRow: function(oEvent) {
			var that = this;
			var oButton = oEvent.getSource();
			var oRowContext = oButton.getBindingContext();
			
			if (!oRowContext) {
				MessageToast.show("No se pudo obtener la información de la fila");
				return;
			}
			
			// Obtener el índice de la fila
			var sRowIndex = oRowContext.getPath().split('/').pop();
			
			// Mostrar confirmación antes de eliminar
			MessageBox.confirm("¿Está seguro de que desea eliminar la información del XML de esta fila?", {
				title: "Confirmar eliminación",
				actions: [MessageBox.Action.YES, MessageBox.Action.NO],
				onClose: function(oAction) {
					if (oAction === MessageBox.Action.YES) {
						// Eliminar los datos XML de la fila
						if (that.oXMLDataByRow[sRowIndex]) {
							delete that.oXMLDataByRow[sRowIndex];
							console.log("XML eliminado para fila:", sRowIndex);
						}
						
						// Mostrar mensaje de éxito
						MessageToast.show("Información borrada con éxito");
					}
				}
			});
		},

		/**
		 * Obtiene los datos del popup
		 */
		getPopupData: function() {
			var oData = {};
			
			try {
				// Obtener país seleccionado
				var oComboPais = this.byId("comboPais");
				if (oComboPais) {
					oData.country = oComboPais.getSelectedKey() || "";
					oData.nacional = (oData.country === "MX") ? "Y" : "N";
				}
				
				// Obtener centro de costos
				var oComboCentroCostos = this.byId("comboCentroCostos");
				if (oComboCentroCostos) {
					oData.costNumber = oComboCentroCostos.getSelectedKey() || "";
				}
				
				// Obtener tipo de gasto
				var oComboTipoGasto = this.byId("comboTipoGasto");
				if (oComboTipoGasto) {
					oData.catSpent = oComboTipoGasto.getSelectedKey() || "";
				}
				
				// Obtener Tax ID
				var oInputTaxID = this.byId("inputTaxID");
				if (oInputTaxID) {
					oData.taxId = oInputTaxID.getValue() || "";
				}
				
				// Obtener proveedor (del XML o selección manual)
				var oComboProveedores = this.byId("comboProveedores");
				var oInputNombreEmisor = this.byId("inputNombreEmisor");
				var oVBoxComboProveedores = this.byId("vboxComboProveedores");
				
				if (oVBoxComboProveedores && oVBoxComboProveedores.getVisible()) {
					// Si el combo de proveedores está visible, usar su valor
					if (oComboProveedores) {
						oData.proveedor = oComboProveedores.getSelectedKey() || "";
					}
				} else if (oInputNombreEmisor) {
					// Si el input del emisor está visible, usar su valor
					oData.proveedor = oInputNombreEmisor.getValue() || "";
				}
				
				console.log("Datos del popup obtenidos:", oData);
				
			} catch (oError) {
				console.error("Error al obtener datos del popup:", oError);
			}
			
			return oData;
		},

		/**
		 * Obtiene los datos del sistema
		 */
		getSystemData: function() {
			var oData = {};
			
			try {
				// Tomar datos del registro de la fila actual (modelo de la tabla)
				var sRowIndex = this._sCurrentRowIndex;
				var oViewModel = this.getView().getModel();
				var oModelData = oViewModel ? oViewModel.getData() : {};
				var oRow = (oModelData && oModelData.items && sRowIndex !== undefined) ? oModelData.items[Number(sRowIndex)] : null;
				var oFirstRecord = (oModelData && oModelData.originalItems && oModelData.originalItems.length > 0) ? oModelData.originalItems[0] : null;

				// DocUser y Cardnumber desde el servicio (por fila si existe, si no desde el primero)
				oData.docUser = (oRow && oRow.docUser) || (oFirstRecord && oFirstRecord.docUser) || "";
				oData.cardnumber = (oRow && oRow.cardnumber) || (oFirstRecord && oFirstRecord.cardnumber) || "";

				// Uname = ID de usuario logueado en Launchpad (FLP)
				var sFLPUserId = "";
				try {
					if (typeof sap !== "undefined" && sap.ushell && sap.ushell.Container && typeof sap.ushell.Container.getUser === "function") {
						var oFLPUser = sap.ushell.Container.getService("UserInfo");
						///var oFLPUser = sap.ushell.Container.getUser();
						sFLPUserId = (oFLPUser && typeof oFLPUser.getId === "function") ? oFLPUser.getId() : "";
					}
				} catch (e) { /* ignore */ }

				console.log(sFLPUserId);
				oData.uname = sFLPUserId || (oRow && oRow.name) || (oFirstRecord && oFirstRecord.name) || "";
				
				// Fecha actual
				oData.dateUpComp = new Date().toISOString();
				
				// Valores por defecto requeridos
				oData.stat = "En Revisión";      // Hardcodeado
				oData.statusAct = "En Revisión";  // Hardcodeado
				oData.commentRej = "";
				
				console.log("Datos del sistema obtenidos:", oData);
				
			} catch (oError) {
				console.error("Error al obtener datos del sistema:", oError);
			}
			
			return oData;
		},

		/**
		 * Construye el objeto de datos para envío
		 */
		buildDataToSend: function(oXMLData, oPopupData, oSystemData) {
			var oDataToSend = {};
			
			try {
				// Datos del sistema
				oDataToSend.DocUser = oSystemData.docUser || "";
				oDataToSend.Cardnumber = oSystemData.cardnumber || "";
				//oDataToSend.Uname = oSystemData.uname || "";
				oDataToSend.Uname = "ORODRIGUEZ";
				oDataToSend.Stat = oSystemData.stat || "En Revisión";
				oDataToSend.StatusAct = oSystemData.statusAct || "En Revisión";
				oDataToSend.CommentRej = oSystemData.commentRej || "";
				
				// Datos del popup
				oDataToSend.Country = oPopupData.country || "MEX";
				oDataToSend.Nacional = oPopupData.nacional || "N";
				oDataToSend.CostNumber = oPopupData.costNumber || "12356";
				oDataToSend.CatSpent = oPopupData.catSpent || "VIATICOS";
				oDataToSend.TaxId = oPopupData.taxId || "";
				oDataToSend.Proveedor = oPopupData.proveedor || "";
				
				// Datos del XML
				oDataToSend.Rfc = oXMLData.emisor ? oXMLData.emisor.rfc : "";
				oDataToSend.TrnsAmount = oXMLData.totales ? oXMLData.totales.total : "0";
				oDataToSend.AmountSub = oXMLData.totales ? oXMLData.totales.subtotal : "0";
				oDataToSend.AmountInv = oXMLData.totales ? oXMLData.totales.total : "0";
				// Tip desde popup de desglose por fila (si existe)
				var sRowIndex = this._sCurrentRowIndex;
				oDataToSend.Tip = (this.oTipByRow && sRowIndex !== undefined && this.oTipByRow[sRowIndex]) ? this.oTipByRow[sRowIndex] : "0.00";
				oDataToSend.Uuid = oXMLData.uuid || "";
				
				// Fechas
				oDataToSend.DateUpComp = this.formatDateForOData(oSystemData.dateUpComp);
				oDataToSend.DateUpXml = oXMLData.factura ? this.formatDateForOData(oXMLData.factura.fecha) : this.formatDateForOData(new Date());
				oDataToSend.TrnsDate = oXMLData.factura ? this.formatDateForOData(oXMLData.factura.fecha) : this.formatDateForOData(new Date());
				
				// Si no hay proveedor del XML, usar el seleccionado manualmente
				if (!oDataToSend.Proveedor && oPopupData.proveedor) {
					oDataToSend.Proveedor = oPopupData.proveedor;
				}
				
				console.log("Datos construidos para envío:", oDataToSend);
				
			} catch (oError) {
				console.error("Error al construir datos para envío:", oError);
			}
			
			return oDataToSend;
		},

		/**
		 * Formatea una fecha para el formato OData
		 */
		formatDateForOData: function(sDate) {
			try {
				var oDate;
				
				if (typeof sDate === 'string') {
					// Si es string, intentar parsearlo
					oDate = new Date(sDate);
				} else if (sDate instanceof Date) {
					oDate = sDate;
				} else {
					oDate = new Date();
				}
				
				// Formatear como /Date(timestamp)/
				var timestamp = oDate.getTime();
				return "\/Date(" + timestamp + ")\/";
				
			} catch (oError) {
				console.error("Error al formatear fecha:", oError);
				return "\/Date(" + new Date().getTime() + ")\/";
			}
		},

		/**
		 * Obtiene el token CSRF para las peticiones POST
		 */
		getCsrfToken: function() {
			try {
				// Obtener el token CSRF del modelo como en el ejemplo
				var oModel = this.getView().getModel();
				if (oModel && oModel.getHeaders && oModel.getHeaders()["x-csrf-token"]) {
					return oModel.getHeaders()["x-csrf-token"];
				}
				
				// Fallback: intentar obtener del meta tag
				var oMetaTag = document.querySelector('meta[name="csrf-token"]');
				if (oMetaTag) {
					return oMetaTag.getAttribute('content');
				}
				
				// Si no se encuentra, usar "fetch" como valor por defecto
				return "fetch";
			} catch (oError) {
				console.error("Error al obtener token CSRF:", oError);
				return "fetch";
			}
		},

		/**
		 * Maneja la respuesta exitosa del envío de factura
		 */
		handleUploadSuccess: function(oResponse) {
			var that = this;
			try {
				console.log("Respuesta exitosa del envío:", oResponse);
				
				// Mostrar mensaje de éxito del servicio de datos
				sap.m.MessageToast.show("Datos de factura enviados exitosamente. Iniciando carga de archivos...");
				
				// Subir archivos (PDF y XML) al servicio UploadFileSet después del éxito de MovimientosSet
				this.uploadFilesToUploadFileSet();
				
				// Cerrar el diálogo
				if (this._oDialogSubirFactura) {
					this._oDialogSubirFactura.close();
				}
				
			} catch (oError) {
				console.error("Error al procesar respuesta exitosa:", oError);
				var sErrorMessage = oError.message || oError.toString() || "Error desconocido";
				sap.m.MessageBox.error("Error al procesar la respuesta: " + sErrorMessage);
			}
		},

		/**
		 * Sube los archivos (XML y PDF) al servicio UploadFileSet
		 * Basado en la lógica de tesoreriaApp
		 */
		uploadFilesToUploadFileSet: function() {
			var that = this;
			
			// Verificar que haya partner y al menos un archivo
			if (!this._sCurrentPartner) {
				console.warn("No hay partner disponible para subir archivos");
				return;
			}
			
			var aFilesToUpload = [];
			
			// Agregar archivo PDF primero (si existe)
			if (this._oSelectedPDFFile && this._sSelectedPDFFileName) {
				aFilesToUpload.push({
					file: this._oSelectedPDFFile,
					fileName: this._sSelectedPDFFileName,
					type: "PDF"
				});
			}
			
			// Agregar archivo XML segundo (si existe)
			if (this._oSelectedXMLFile && this._sSelectedXMLFileName) {
				aFilesToUpload.push({
					file: this._oSelectedXMLFile,
					fileName: this._sSelectedXMLFileName,
					type: "XML"
				});
			}
			
			if (aFilesToUpload.length === 0) {
				console.warn("No hay archivos para subir al servicio UploadFileSet");
				return;
			}
			
			console.log("Iniciando subida de archivos al servicio UploadFileSet:", {
				totalArchivos: aFilesToUpload.length,
				archivos: aFilesToUpload.map(function(f) { return f.fileName + " (" + f.type + ")"; })
			});
			
			// Subir cada archivo secuencialmente (primero PDF, luego XML)
			aFilesToUpload.forEach(function(oFileData, iIndex) {
				setTimeout(function() {
					console.log("Subiendo archivo " + (iIndex + 1) + " de " + aFilesToUpload.length + ": " + oFileData.fileName + " (" + oFileData.type + ")");
					that.uploadSingleFileToUploadFileSet(oFileData.file, oFileData.fileName, that._sCurrentPartner, oFileData.type);
				}, iIndex * 500); // Delay para evitar sobrecarga
			});
		},

		/**
		 * Sube un solo archivo al servicio UploadFileSet
		 */
		uploadSingleFileToUploadFileSet: function(oFile, sFileName, sPartner, sFileType) {
			var that = this;
			
			try {
				console.log("Subiendo archivo al servicio UploadFileSet:", sFileName, "Partner:", sPartner);
				
				// Obtener token CSRF
				var sToken = "";
				try {
					if (oModelcards && oModelcards.getSecurityToken) {
						sToken = oModelcards.getSecurityToken();
					} else {
						sToken = this.getCsrfToken();
					}
				} catch (e) {
					console.warn("Error al obtener token CSRF, usando 'fetch':", e);
					sToken = "fetch";
				}
				
				// Construir el header SLUG con el formato: partner/cardnumber/zkey/pos/filename
				var sHeaderValue = (function() {
					try {
						var sRowIndex = that._sCurrentRowIndex;
						var oModel = that.getView().getModel();
						var oData = oModel ? oModel.getData() : {};
						var oRow = (oData && oData.items && sRowIndex !== undefined) ? oData.items[Number(sRowIndex)] : null;
						var partner = (oRow && oRow.partner) || sPartner || "";
						var cardnumber = (oRow && oRow.cardnumber) || "";
						var zkey = (oRow && oRow.zkey) || "";
						var pos = (oRow && oRow.pos) || "";
						return [partner, cardnumber, zkey, pos, sFileName].join("/");
					} catch (e) {
						return [sPartner || "", "", "", "", sFileName].join("/");
					}
				})();
				console.log("Header SLUG:", sHeaderValue);
				
				// Usar AJAX directamente para mayor control (basado en lógica de tesoreriaApp)
				var sUploadUrl = "/sap/opu/odata/sap/ZGW_CARDS_SRV/UploadFileSet";
				
				// Configurar headers para AJAX
				var oHeaders = {
					"x-csrf-token": sToken,
					"SLUG": sHeaderValue
				};
				
				// Leer el archivo y subirlo
				var oReader = new FileReader();
				oReader.onload = function(oFileEvent) {
					var oFileData = oFileEvent.target.result;
					
					$.ajax({
						url: sUploadUrl,
						type: "POST",
						data: oFileData,
						headers: oHeaders,
						processData: false,
						contentType: false,
						success: function(oResponse) {
							console.log("Archivo " + (sFileType || "") + " subido exitosamente al servicio UploadFileSet:", sFileName);
							var sMessage = "Archivo " + sFileName;
							if (sFileType) {
								sMessage += " (" + sFileType + ")";
							}
							sMessage += " subido exitosamente";
							sap.m.MessageToast.show(sMessage);
						},
						error: function(jqXHR, textStatus, errorThrown) {
							console.error("Error al subir archivo " + (sFileType || "") + " al servicio UploadFileSet:", sFileName, errorThrown);
							var sMessage = "Error al subir archivo " + sFileName;
							if (sFileType) {
								sMessage += " (" + sFileType + ")";
							}
							sMessage += " al servicio UploadFileSet";
							sap.m.MessageToast.show(sMessage);
						}
					});
				};
				
				oReader.onerror = function() {
					console.error("Error al leer el archivo para subir:", sFileName);
					sap.m.MessageToast.show("Error al leer el archivo " + sFileName);
				};
				
				oReader.readAsArrayBuffer(oFile);
				
			} catch (oError) {
				console.error("Error en uploadSingleFileToUploadFileSet:", oError);
				sap.m.MessageToast.show("Error al subir archivo " + sFileName);
			}
		},

		/**
		 * Maneja la respuesta exitosa del servicio UploadFileSet
		 */
		handleUploadFileSetComplete: function(oEvent, sFileName) {
			console.log("UploadFileSet Complete - Archivo:", sFileName);
			console.log("UploadFileSet Complete - Response:", oEvent.getParameter("response"));
			console.log("UploadFileSet Complete - Status:", oEvent.getParameter("status"));
			
			sap.m.MessageToast.show("Archivo " + sFileName + " subido exitosamente al servicio UploadFileSet");
		},

		/**
		 * Maneja los errores del servicio UploadFileSet
		 */
		handleUploadFileSetAborted: function(oEvent, sFileName) {
			console.error("UploadFileSet Aborted - Archivo:", sFileName);
			sap.m.MessageToast.show("Error al subir archivo " + sFileName + " al servicio UploadFileSet");
		},

		/**
		 * Maneja los errores del envío de factura
		 */
		handleUploadError: function(oError) {
			console.error("Error en envío de factura:", oError);
			
			try {
				var sErrorMessage = "Error al enviar la factura";
				
				// Intentar obtener mensaje de error detallado
				if (oError && oError.response && oError.response.body) {
					try {
						var respuestaError = oError.response.body;
						var miErrorRespuestaJson = JSON.parse(respuestaError);
						
						// Extraer mensajes de error detallados
						var mensajesError = [];
						if (miErrorRespuestaJson.error && miErrorRespuestaJson.error.innererror && miErrorRespuestaJson.error.innererror.errordetails) {
							mensajesError = miErrorRespuestaJson.error.innererror.errordetails.map(function (detalle) {
								return detalle.message || detalle.text || "";
							}).filter(function(msg) { return msg; });
						} else if (miErrorRespuestaJson.error && miErrorRespuestaJson.error.message) {
							var oMessage = miErrorRespuestaJson.error.message;
							mensajesError = [oMessage.value || oMessage || ""];
						}
						
						if (mensajesError.length > 0) {
							sErrorMessage += ": " + mensajesError.join(", ");
						}
					} catch (e) {
						console.warn("No se pudo parsear el error detallado:", e);
						sErrorMessage += ": " + oError.response.body;
					}
				} else if (oError && oError.message) {
					sErrorMessage += ": " + oError.message;
				} else if (oError && oError.statusText) {
					sErrorMessage += ": " + oError.statusText;
				} else {
					sErrorMessage += ": Error desconocido";
				}
				
				sap.m.MessageBox.warning(sErrorMessage);
				
			} catch (oErrorHandler) {
				console.error("Error al procesar el error:", oErrorHandler);
				sap.m.MessageBox.error("Error al enviar la factura");
			}
		},

		/**
		 * Aplica los filtros seleccionados a los datos de la tabla
		 */
		onSearchFixedAssets: function() {
			console.log("=== INICIANDO BÚSQUEDA DE FILTROS ===");
			
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Obtener valores de los filtros
			var oDateRangeControl = this.byId("dateRangeRangoFechas");
			var oDateRangeValue = oDateRangeControl.getDateValue();
			var aSelectedProviders = oData.multiSelect.multiInputNombreProveedor || [];
			var aSelectedStatuses = oData.multiSelect.multiInputEstatus || [];
			
			console.log("Valores de filtros obtenidos:", {
				dateRangeValue: oDateRangeValue,
				selectedProviders: aSelectedProviders,
				selectedStatuses: aSelectedStatuses
			});
			
			// Aplicar filtros secuencialmente
			var aFilteredItems = oData.originalItems ? oData.originalItems.slice() : [];
			
			// 1. Filtro por rango de fechas
			if (oDateRangeValue && typeof oDateRangeValue === 'object' && oDateRangeValue.startDate && oDateRangeValue.endDate) {
				console.log("Aplicando filtro de fechas...");
				aFilteredItems = this.applyDateFilter(aFilteredItems, oDateRangeValue);
				console.log("Filtro de fechas aplicado. Items restantes:", aFilteredItems.length);
			} else {
				console.log("No se aplicó filtro de fechas - rango no válido:", oDateRangeValue);
			}
			
			// 2. Filtro por proveedores
			if (aSelectedProviders.length > 0) {
				aFilteredItems = this.applyProviderFilter(aFilteredItems, aSelectedProviders);
			}
			
			// 3. Filtro por estatus
			if (aSelectedStatuses.length > 0) {
				aFilteredItems = this.applyStatusFilter(aFilteredItems, aSelectedStatuses);
			}
			
			// Actualizar el modelo con los datos filtrados
			this.updateTableData(aFilteredItems);
			
			// Mostrar mensaje informativo
			var iTotalCount = oData.originalItems ? oData.originalItems.length : 0;
			var sMessage = "Filtros aplicados. Mostrando " + aFilteredItems.length + " de " + iTotalCount + " registros.";
			sap.m.MessageToast.show(sMessage);
		},

		/**
		 * Aplica filtro por rango de fechas
		 */
		applyDateFilter: function(aItems, oDateRange) {
			console.log("=== APLICANDO FILTRO DE FECHAS ===");
			console.log("Items a filtrar:", aItems.length);
			console.log("Rango de fechas:", oDateRange);
			
			var aFilteredItems = [];
			var oStartDate = new Date(oDateRange.startDate);
			var oEndDate = new Date(oDateRange.endDate);
			
			// Ajustar las fechas para incluir todo el día
			oStartDate.setHours(0, 0, 0, 0);
			oEndDate.setHours(23, 59, 59, 999);
			
			console.log("Filtro de fechas - Rango:", {
				startDate: oStartDate,
				endDate: oEndDate
			});
			
			for (var i = 0; i < aItems.length; i++) {
				var oItem = aItems[i];
				
				// Parsear la fecha del item correctamente
				var oItemDate;
				if (oItem.fecha && typeof oItem.fecha === 'string') {
					// Si la fecha viene como string "YYYY-MM-DD", parsearla correctamente
					var aDateParts = oItem.fecha.split('-');
					if (aDateParts.length === 3) {
						oItemDate = new Date(parseInt(aDateParts[0]), parseInt(aDateParts[1]) - 1, parseInt(aDateParts[2]));
					} else {
						oItemDate = new Date(oItem.fecha);
					}
				} else {
					oItemDate = new Date(oItem.fecha);
				}
				
				console.log("Comparando fecha del item:", {
					itemFecha: oItem.fecha,
					parsedDate: oItemDate,
					startDate: oStartDate,
					endDate: oEndDate,
					isInRange: oItemDate >= oStartDate && oItemDate <= oEndDate
				});
				
				if (oItemDate >= oStartDate && oItemDate <= oEndDate) {
					aFilteredItems.push(oItem);
				}
			}
			
			console.log("Filtro de fechas - Resultado:", {
				totalItems: aItems.length,
				filteredItems: aFilteredItems.length
			});
			
			return aFilteredItems;
		},

		/**
		 * Aplica filtro por proveedores seleccionados
		 */
		applyProviderFilter: function(aItems, aSelectedProviders) {
			var aFilteredItems = [];
			
			for (var i = 0; i < aItems.length; i++) {
				var oItem = aItems[i];
				var sItemProvider = oItem.nombreProveedor ? oItem.nombreProveedor.toLowerCase() : "";
				
				// Verificar si el proveedor del item coincide con alguno de los seleccionados
				for (var j = 0; j < aSelectedProviders.length; j++) {
					var sSelectedProvider = aSelectedProviders[j].toLowerCase();
					if (sItemProvider.includes(sSelectedProvider) || sSelectedProvider.includes(sItemProvider)) {
						aFilteredItems.push(oItem);
						break; // Salir del bucle interno si encuentra coincidencia
					}
				}
			}
			
			return aFilteredItems;
		},

		/**
		 * Aplica filtro por estatus seleccionados
		 */
		applyStatusFilter: function(aItems, aSelectedStatuses) {
			var aFilteredItems = [];
			
			for (var i = 0; i < aItems.length; i++) {
				var oItem = aItems[i];
				var sItemStatus = oItem.estatus ? oItem.estatus.toLowerCase() : "";
				
				// Verificar si el estatus del item coincide con alguno de los seleccionados
				for (var j = 0; j < aSelectedStatuses.length; j++) {
					var sSelectedStatus = aSelectedStatuses[j].toLowerCase();
					if (sItemStatus === sSelectedStatus) {
						aFilteredItems.push(oItem);
						break; // Salir del bucle interno si encuentra coincidencia
					}
				}
			}
			
			return aFilteredItems;
		},

		/**
		 * Actualiza los datos de la tabla con los resultados filtrados
		 */
		updateTableData: function(aFilteredItems) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Actualizar los datos filtrados
			oData.items = aFilteredItems;
			oData.filterState.filteredCount = aFilteredItems.length;
			var iOriginalCount = oData.originalItems ? oData.originalItems.length : 0;
			oData.filterState.isFiltered = aFilteredItems.length !== iOriginalCount;
			
			// Refrescar el modelo
			oModel.refresh(true);
		},

		/**
		 * Limpia todos los filtros y restaura los datos originales
		 */
		clearAllFilters: function() {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Limpiar controles de filtros
			this.byId("dateRangeRangoFechas").setValue(null);
			
			// Limpiar tokens de MultiInput de proveedores
			var oMultiInputProveedores = this.byId("multiInputNombreProveedor");
			if (oMultiInputProveedores) {
				oMultiInputProveedores.removeAllTokens();
			}
			
			// Limpiar tokens de MultiInput de estatus
			var oMultiInputEstatus = this.byId("multiInputEstatus");
			if (oMultiInputEstatus) {
				oMultiInputEstatus.removeAllTokens();
			}
			
			// Limpiar arrays del modelo
			oData.multiSelect.multiInputNombreProveedor = [];
			oData.multiSelect.multiInputEstatus = [];
			
			// Restaurar datos originales
			oData.items = oData.originalItems ? oData.originalItems.slice() : [];
			oData.filterState.filteredCount = oData.originalItems ? oData.originalItems.length : 0;
			oData.filterState.isFiltered = false;
			
			// Refrescar el modelo
			oModel.refresh(true);
			
			sap.m.MessageToast.show("Filtros limpiados. Mostrando todos los registros.");
		},

		/**
		 * Abre el diálogo para adaptar la configuración de filtros
		 */
		onAdaptarFiltros: function() {
			this.showFilterConfigDialog();
		},

		/**
		 * Muestra el diálogo de configuración de filtros
		 */
		showFilterConfigDialog: function() {
			var that = this;
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Crear checkboxes para cada filtro
			var aCheckBoxes = oData.filterConfig.availableFilters.map(function(filter) {
				var oCheckBox = new sap.m.CheckBox({
					text: filter.label,
					selected: filter.visible
				});
				
				// Agregar la clave como propiedad personalizada
				oCheckBox.data("filterKey", filter.key);
				
				// Agregar evento de selección
				oCheckBox.attachSelect(function(oEvent) {
					var oCheckBox = oEvent.getSource();
					var sKey = oCheckBox.data("filterKey");
					var bSelected = oCheckBox.getSelected();
					
					// Actualizar el estado en la configuración
					var aFilters = oData.filterConfig.availableFilters;
					for (var i = 0; i < aFilters.length; i++) {
						if (aFilters[i].key === sKey) {
							aFilters[i].visible = bSelected;
							break;
						}
					}
				});
				
				return oCheckBox;
			});
			
			var oDialog = new sap.m.Dialog({
				title: "Configurar Visibilidad de Filtros",
				contentWidth: "400px",
				contentHeight: "auto",
				content: [
					new sap.m.VBox({
						items: [
							new sap.m.Panel({
								headerText: "Filtros Disponibles",
								content: [
									new sap.m.VBox({
										items: aCheckBoxes,
										class: "sapUiMediumMargin"
									})
								]
							})
						],
						class: "sapUiMediumMargin"
					})
				],
				beginButton: new sap.m.Button({
					text: "Aplicar",
					type: "Emphasized",
					press: function() {
						that.applyFilterConfig();
						oDialog.close();
					}
				}),
				endButton: new sap.m.Button({
					text: "Cancelar",
					press: function() {
						// Restaurar estado original
						that.restoreOriginalFilterConfig();
						oDialog.close();
					}
				}),
				afterClose: function() {
					oDialog.destroy();
				}
			});
			
			// Guardar estado original para cancelar
			this.originalFilterConfig = JSON.parse(JSON.stringify(oData.filterConfig.availableFilters));
			
			oDialog.open();
		},

		/**
		 * Aplica la configuración de filtros seleccionada
		 */
		applyFilterConfig: function() {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			
			// Validar que al menos un filtro esté visible
			var aVisibleFilters = oData.filterConfig.availableFilters.filter(function(filter) {
				return filter.visible;
			});
			
			if (aVisibleFilters.length === 0) {
				sap.m.MessageToast.show("Debe mantener al menos un filtro visible.");
				return;
			}
			
			// Actualizar la visibilidad en el modelo
			oData.filterConfig.availableFilters.forEach(function(filter) {
				oData.visibility[filter.key] = filter.visible;
			});
			
			// Refrescar el modelo
			oModel.refresh(true);
			
			// Forzar actualización de los controles específicos
			var that = this;
			setTimeout(function() {
				var oVBoxRangoFechas = that.byId("vboxFiltroRangoFechas");
				var oVBoxProveedor = that.byId("vboxFiltroNombreProveedor");
				var oVBoxEstatus = that.byId("vboxFiltroEstatus");
				
				if (oVBoxRangoFechas) {
					oVBoxRangoFechas.setVisible(oData.visibility.filtroRangoFechas);
				}
				if (oVBoxProveedor) {
					oVBoxProveedor.setVisible(oData.visibility.filtroNombreProveedor);
				}
				if (oVBoxEstatus) {
					oVBoxEstatus.setVisible(oData.visibility.filtroEstatus);
				}
			}, 100);
			
			// Mostrar mensaje informativo
			var sMessage = "Configuración aplicada. " + aVisibleFilters.length + " filtro(s) visible(s).";
			sap.m.MessageToast.show(sMessage);
		},

		/**
		 * Restaura la configuración original de filtros
		 */
		restoreOriginalFilterConfig: function() {
			if (this.originalFilterConfig) {
				var oModel = this.getView().getModel();
				var oData = oModel.getData();
				
				// Restaurar configuración original
				oData.filterConfig.availableFilters = JSON.parse(JSON.stringify(this.originalFilterConfig));
				
				// Actualizar visibilidad
				oData.filterConfig.availableFilters.forEach(function(filter) {
					oData.visibility[filter.key] = filter.visible;
				});
				
				oModel.refresh(true);
			}
		},


		/**
		 * Maneja la solicitud de ayuda de valores para los MultiInput
		 */
		onValueHelpRequest: function(oEvent) {
			var oSource = oEvent.getSource();
			var sSourceId = oSource.getId();
			
			// Determinar qué tipo de ayuda mostrar
			if (sSourceId.includes("NombreProveedor")) {
				this.showProviderValueHelp(oSource);
			} else if (sSourceId.includes("Estatus")) {
				this.showStatusValueHelp(oSource);
			}
		},

		/**
		 * Muestra la ayuda de valores para proveedores
		 */
		showProviderValueHelp: function(oMultiInput) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Obtener lista única de proveedores
			var aUniqueProviders = [];
			var aProviders = oData.originalItems ? oData.originalItems.map(function(item) {
				return item.nombreProveedor;
			}).filter(function(provider) {
				return provider && provider.trim() !== "";
			}) : [];
			
			// Eliminar duplicados
			aUniqueProviders = aProviders.filter(function(provider, index) {
				return aProviders.indexOf(provider) === index;
			});
			
			console.log("Proveedores únicos encontrados:", aUniqueProviders);
			
			// Crear items para el diálogo
			var aItems = aUniqueProviders.map(function(provider) {
				return new sap.m.StandardListItem({
					title: provider,
					key: provider
				});
			});
			
			console.log("Items creados para el diálogo:", aItems);
			
			this.showValueHelpDialog("Seleccionar Proveedores", aItems, oMultiInput);
		},

		/**
		 * Muestra la ayuda de valores para estatus
		 */
		showStatusValueHelp: function(oMultiInput) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Obtener valores únicos de estatus
			var aUniqueStatuses = [];
			var aStatuses = oData.originalItems ? oData.originalItems.map(function(item) {
				return item.estatus;
			}).filter(function(estatus) {
				return estatus && estatus.trim() !== "";
			}) : [];
			
			// Eliminar duplicados
			aUniqueStatuses = aStatuses.filter(function(estatus, index) {
				return aStatuses.indexOf(estatus) === index;
			});
			
			// Si no hay estatus en los datos, usar valores por defecto
			if (aUniqueStatuses.length === 0) {
				aUniqueStatuses = ["Pendiente", "Aprobado", "Rechazado", "En Proceso"];
			}
			
			console.log("Estatus disponibles:", aUniqueStatuses);
			
			// Crear items para el diálogo
			var aItems = aUniqueStatuses.map(function(status) {
				return new sap.m.StandardListItem({
					title: status,
					key: status
				});
			});
			
			console.log("Items de estatus creados:", aItems);
			
			this.showValueHelpDialog("Seleccionar Estatus", aItems, oMultiInput);
		},

		/**
		 * Muestra el diálogo de ayuda de valores
		 */
		showValueHelpDialog: function(sTitle, aItems, oMultiInput) {
			var that = this;
			
			console.log("Mostrando diálogo:", sTitle, "con", aItems.length, "items");
			
			// Obtener valores actualmente seleccionados
			var aCurrentTokens = oMultiInput.getTokens();
			var aCurrentValues = aCurrentTokens.map(function(token) {
				return token.getText();
			});
			
			console.log("Valores actualmente seleccionados:", aCurrentValues);
			
			// Crear el List con items
			var oList = new sap.m.List({
				mode: "MultiSelect",
				items: aItems
			});
			
			var oDialog = new sap.m.Dialog({
				title: sTitle,
				contentWidth: "400px",
				contentHeight: "300px",
				content: [oList],
				beginButton: new sap.m.Button({
					text: "Aplicar",
					type: "Emphasized",
					press: function() {
						// Obtener selección final
						var aSelectedItems = oList.getSelectedItems();
						var aSelectedValues = aSelectedItems.map(function(item) {
							return item.getTitle();
						});
						
						console.log("Valores seleccionados para aplicar:", aSelectedValues);
						
						// Actualizar tokens del MultiInput
						that.updateMultiInputTokens(oMultiInput, aSelectedValues);
						oDialog.close();
					}
				}),
				endButton: new sap.m.Button({
					text: "Cancelar",
					press: function() {
						oDialog.close();
					}
				}),
				afterClose: function() {
					oDialog.destroy();
				}
			});
			
			// Preseleccionar items que ya están seleccionados usando setTimeout
			setTimeout(function() {
				console.log("Preseleccionando items...");
				// Preseleccionar items basado en tokens actuales
				var aListItems = oList.getItems();
				console.log("Items en la lista:", aListItems.length);
				
				for (var i = 0; i < aListItems.length; i++) {
					var oListItem = aListItems[i];
					var sItemTitle = oListItem.getTitle();
					if (aCurrentValues.indexOf(sItemTitle) !== -1) {
						oList.setSelectedItem(oListItem, true);
						console.log("Preseleccionado:", sItemTitle);
					}
				}
			}, 100);
			
			oDialog.open();
		},

		/**
		 * Actualiza los tokens de un MultiInput
		 */
		updateMultiInputTokens: function(oMultiInput, aValues) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			var sMultiInputId = oMultiInput.getId();
			
			console.log("Actualizando tokens para:", sMultiInputId, "con valores:", aValues);
			
			// Determinar qué array actualizar
			if (sMultiInputId.includes("NombreProveedor")) {
				oData.multiSelect.multiInputNombreProveedor = aValues;
			} else if (sMultiInputId.includes("Estatus")) {
				oData.multiSelect.multiInputEstatus = aValues;
			}
			
			// Limpiar tokens existentes
			oMultiInput.removeAllTokens();
			
			// Agregar nuevos tokens
			for (var i = 0; i < aValues.length; i++) {
				var oToken = new sap.m.Token({
					text: aValues[i],
					key: aValues[i]
				});
				oMultiInput.addToken(oToken);
			}
			
			// Refrescar el modelo
			oModel.refresh(true);
			
			console.log("Tokens actualizados. Modelo sincronizado.");
		},

		/**
		 * Maneja las sugerencias para los MultiInput
		 */
		onSuggestFilters: function(oEvent) {
			var oSource = oEvent.getSource();
			var sQuery = oEvent.getParameter("suggestValue");
			var sSourceId = oSource.getId();
			
			var aSuggestions = [];
			
			if (sSourceId.includes("NombreProveedor")) {
				aSuggestions = this.getProviderSuggestions(sQuery);
			} else if (sSourceId.includes("Estatus")) {
				aSuggestions = this.getStatusSuggestions(sQuery);
			}
			
			oSource.suggestItems(aSuggestions);
		},

		/**
		 * Obtiene sugerencias de proveedores
		 */
		getProviderSuggestions: function(sQuery) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			var aUniqueProviders = [];
			var aProviders = oData.originalItems ? oData.originalItems.map(function(item) {
				return item.nombreProveedor;
			}).filter(function(provider) {
				return provider && provider.trim() !== "";
			}) : [];
			
			// Eliminar duplicados y filtrar por query
			aUniqueProviders = aProviders.filter(function(provider, index) {
				return aProviders.indexOf(provider) === index && 
					   provider.toLowerCase().includes(sQuery.toLowerCase());
			});
			
			return aUniqueProviders.map(function(provider) {
				return new sap.ui.core.Item({
					text: provider,
					key: provider
				});
			});
		},

		/**
		 * Obtiene sugerencias de estatus
		 */
		getStatusSuggestions: function(sQuery) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			
			// Obtener estatus únicos de los datos reales
			var aUniqueStatuses = [];
			var aStatuses = oData.originalItems ? oData.originalItems.map(function(item) {
				return item.estatus;
			}).filter(function(estatus) {
				return estatus && estatus.trim() !== "";
			}) : [];
			
			// Eliminar duplicados y filtrar por query
			aUniqueStatuses = aStatuses.filter(function(status, index) {
				return aStatuses.indexOf(status) === index && 
					   status.toLowerCase().includes(sQuery.toLowerCase());
			});
			
			// Si no hay estatus en los datos, usar valores por defecto
			if (aUniqueStatuses.length === 0) {
				aUniqueStatuses = ["Pendiente", "Aprobado", "Rechazado", "En Proceso"];
			}
			
			return aUniqueStatuses.map(function(status) {
				return new sap.ui.core.Item({
					text: status,
					key: status
				});
			});
		},

		/**
		 * Maneja la actualización de tokens en MultiInput
		 */
		onTokenUpdate: function(oEvent) {
			var oSource = oEvent.getSource();
			var sSourceId = oSource.getId();
			var sType = oEvent.getParameter("type");
			var oToken = oEvent.getParameter("token");
			
			console.log("Token actualizado:", sType, "en", sSourceId);
			if (oToken) {
				console.log("Token eliminado:", oToken.getText());
			}
			
			// Solo manejar eliminación de tokens
			if (sType === "removed") {
				this.updateModelFromTokens(oSource);
			}
		},

		/**
		 * Actualiza el modelo de datos basado en los tokens actuales del MultiInput
		 */
		updateModelFromTokens: function(oMultiInput) {
			var oModel = this.getView().getModel();
			var oData = oModel.getData();
			var sMultiInputId = oMultiInput.getId();
			
			// Usar setTimeout para asegurar que el token se haya eliminado completamente
			setTimeout(function() {
				// Obtener tokens actuales después de la eliminación
				var aCurrentTokens = oMultiInput.getTokens();
				var aCurrentValues = aCurrentTokens.map(function(token) {
					return token.getText();
				});
				
				console.log("Tokens actuales después de eliminación:", aCurrentValues);
				
				// Actualizar el array correspondiente en el modelo
				if (sMultiInputId.includes("NombreProveedor")) {
					oData.multiSelect.multiInputNombreProveedor = aCurrentValues;
					console.log("Array de proveedores actualizado:", oData.multiSelect.multiInputNombreProveedor);
				} else if (sMultiInputId.includes("Estatus")) {
					oData.multiSelect.multiInputEstatus = aCurrentValues;
					console.log("Array de estatus actualizado:", oData.multiSelect.multiInputEstatus);
				}
				
				// Refrescar el modelo
				oModel.refresh(true);
			}, 50);
		},

		/**
		 * Limpia los campos de archivos PDF y XML
		 */
		clearFileUploaders: function() {
			try {
				// Limpiar el FileUploader de PDF
				var oFileUploaderPDF = this.byId("fileUploaderPDF");
				if (oFileUploaderPDF) {
					oFileUploaderPDF.setValue("");
					// Limpiar también el input HTML subyacente
					var oFileInputPDF = oFileUploaderPDF.getDomRef("fu");
					if (oFileInputPDF) {
						oFileInputPDF.value = "";
					}
				}
				
				// Limpiar el FileUploader de XML
				var oFileUploaderXML = this.byId("fileUploaderXML");
				if (oFileUploaderXML) {
					oFileUploaderXML.setValue("");
					// Limpiar también el input HTML subyacente
					var oFileInputXML = oFileUploaderXML.getDomRef("fu");
					if (oFileInputXML) {
						oFileInputXML.value = "";
					}
				}
				
				// Limpiar otros campos del formulario si es necesario
				var oComboProveedores = this.byId("comboProveedores");
				if (oComboProveedores) {
					oComboProveedores.setSelectedKey("");
				}
				
				// Limpiar ComboBox de Centros de Costos
				var oComboCentroCostos = this.byId("comboCentroCostos");
				if (oComboCentroCostos) {
					oComboCentroCostos.setSelectedKey("");
				}
				
				var oComboTipoGasto = this.byId("comboTipoGasto");
				if (oComboTipoGasto) {
					oComboTipoGasto.setSelectedKey("VIATICOS"); // Resetear al valor por defecto
				}
				
				var oComboPais = this.byId("comboPais");
				if (oComboPais) {
					oComboPais.setSelectedKey("MX"); // Resetear a México por defecto
				}
				
				// Resetear el RadioButtonGroup a "Con factura"
				var oRadioFactura = this.byId("radioFactura");
				if (oRadioFactura) {
					oRadioFactura.setSelectedIndex(0);
				}
				
				// Limpiar campos adicionales del formulario
				var oInputRFC = this.byId("inputRFC");
				if (oInputRFC) {
					oInputRFC.setValue("");
				}
				
				var oInputMontoTotal = this.byId("inputMontoTotal");
				if (oInputMontoTotal) {
					oInputMontoTotal.setValue("");
				}
				
				var oInputFechaExtracto = this.byId("inputFechaExtracto");
				if (oInputFechaExtracto) {
					oInputFechaExtracto.setValue("");
				}
				
				var oInputFechaXML = this.byId("inputFechaXML");
				if (oInputFechaXML) {
					oInputFechaXML.setValue("");
				}
				
				var oInputFechaPDF = this.byId("inputFechaPDF");
				if (oInputFechaPDF) {
					oInputFechaPDF.setValue("");
				}
				
				var oInputFechaCarga = this.byId("inputFechaCarga");
				if (oInputFechaCarga) {
					oInputFechaCarga.setValue("");
				}
				
				var oInputEstatus = this.byId("inputEstatus");
				if (oInputEstatus) {
					oInputEstatus.setValue("");
				}
				
				// Limpiar archivos almacenados
				this._oSelectedPDFFile = null;
				this._sSelectedPDFFileName = null;
				this._oSelectedXMLFile = null;
				this._sSelectedXMLFileName = null;
				this._sCurrentPartner = null;
				
				// Limpiar y resetear campos de proveedor
				var oVBoxInputNombreEmisor = this.byId("vboxInputNombreEmisor");
				if (oVBoxInputNombreEmisor) {
					oVBoxInputNombreEmisor.setVisible(false);
				}
				
				var oInputNombreEmisor = this.byId("inputNombreEmisor");
				if (oInputNombreEmisor) {
					oInputNombreEmisor.setValue("");
				}
				
				// Asegurar que el dropdown de proveedores esté visible
				var oVBoxComboProveedores = this.byId("vboxComboProveedores");
				if (oVBoxComboProveedores) {
					oVBoxComboProveedores.setVisible(true);
				}
				
				// Deshabilitar el botón "Subir" al limpiar los campos
				var oBtnSubir = this.byId("btnSubirFactura");
				if (oBtnSubir) {
					oBtnSubir.setEnabled(false);
				}
				
			} catch (oError) {
				console.error("Error al limpiar los campos:", oError);
			}
		},

		/**
		 * Descarga un archivo CSV con los datos de la tabla
		 */
		onDownloadExcel: function() {
			try {
				var oModel = this.getView().getModel();
				var oData = oModel.getData();
				var aItems = oData.items || [];
				
				if (aItems.length === 0) {
					sap.m.MessageToast.show("No hay datos para exportar");
					return;
				}
				
				// Crear el contenido del archivo CSV
				var sCsvContent = this.generateCsvContent(aItems);
				
				// Crear y descargar el archivo
				this.downloadFile(sCsvContent, "CargaComprobantes.csv", "text/csv;charset=utf-8;");
				
				sap.m.MessageToast.show("Archivo CSV descargado exitosamente");
				
			} catch (oError) {
				console.error("Error al generar Excel:", oError);
				sap.m.MessageToast.show("Error al generar el archivo CSV");
			}
		},

		/**
		 * Genera el contenido del archivo CSV
		 */
		generateCsvContent: function(aItems) {
			// Función para escapar valores CSV
			var escapeCsvValue = function(sValue) {
				if (sValue === null || sValue === undefined) {
					return '';
				}
				sValue = String(sValue);
				// Si el valor contiene comas, comillas o saltos de línea, envolver en comillas
				if (sValue.indexOf(',') !== -1 || sValue.indexOf('"') !== -1 || sValue.indexOf('\n') !== -1) {
					// Escapar comillas dobles duplicándolas
					sValue = sValue.replace(/"/g, '""');
					return '"' + sValue + '"';
				}
				return sValue;
			};
			
			// Crear encabezados CSV
			var sCsvContent = 'Concepto,Importe,Fecha,Nombre Proveedor,Estatus\n';
			
			// Agregar filas de datos
			for (var i = 0; i < aItems.length; i++) {
				var oItem = aItems[i];
				var aRow = [
					escapeCsvValue(oItem.concepto || ''),
					escapeCsvValue(oItem.importe || 0),
					escapeCsvValue(oItem.fecha || ''),
					escapeCsvValue(oItem.nombreProveedor || ''),
					escapeCsvValue(oItem.estatus || '')
				];
				sCsvContent += aRow.join(',') + '\n';
			}
			
			return sCsvContent;
		},

		/**
		 * Descarga un archivo
		 */
		downloadFile: function(sContent, sFileName, sMimeType) {
			// Crear un blob con el contenido
			var oBlob = new Blob([sContent], { type: sMimeType });
			
			// Crear un enlace temporal para la descarga
			var oLink = document.createElement('a');
			oLink.href = window.URL.createObjectURL(oBlob);
			oLink.download = sFileName;
			
			// Agregar el enlace al DOM, hacer clic y removerlo
			document.body.appendChild(oLink);
			oLink.click();
			document.body.removeChild(oLink);
			
			// Liberar la URL del objeto
			window.URL.revokeObjectURL(oLink.href);
		}
	});
});