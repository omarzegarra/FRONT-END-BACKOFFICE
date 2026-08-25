export const DATA_FINEXO = [
	{
		title: '01) Historial de Pago mensual [S/.000]',
		fields: [
			{ label: 'Sin Historial', firstColumn: '0%', secondColumn: 'Nota: 0%' },
			{ label: 'Con Historial', firstColumn: '100%', secondColumn: 'Nota: 100%' }
		]
	},
	{
		title: '02) [%] Rango de retraso de pago [09 meses]',
		fields: [
			{ label: 'Dentro del rango de tolerancia <= 8 días', firstColumn: '100%', secondColumn: 'Nota: 100%' },
			{ label: '[%] con retrasos >= 9 días', firstColumn: '', secondColumn: 'Nota:' },
			{ label: 'De 0% a 5% del total pagado de los últimos 9 meses', firstColumn: '50%', secondColumn: 'Nota: 50%' },
			{ label: 'De 5% a 15% del total pagado de los últimos 9 meses', firstColumn: '30%', secondColumn: 'Nota: 30%' },
			{ label: 'Mayores a 15%', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '03) [%] Con reprogramaciones [09 meses]',
		fields: [
			{ label: 'Sin reprogramación', firstColumn: '100%', secondColumn: 'Nota: 100%' },
			{ label: '[%] con reprogramaciones >= 01 días', firstColumn: '', secondColumn: 'Nota:' },
			{ label: 'De 0% a 5% del total reprogram. de los últimos 9 meses', firstColumn: '50%', secondColumn: 'Nota: 50%' },
			{ label: 'De 5% a 10% del total reprogram. de los últimos 9 meses', firstColumn: '30%', secondColumn: 'Nota: 0%' },
			{ label: 'Mayores a 10%', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '04) [%] Con retraso >= 09 días [Histórico]',
		fields: [
			{ label: 'Dentro del rango de tolerancia <= 8 días', firstColumn: '100%', secondColumn: 'Nota: 0%' },
			{ label: '[%] con retrasos >= 09 días', firstColumn: '', secondColumn: 'Nota:' },
			{ label: 'De 0% a 5% del total pagado históricamente', firstColumn: '70%', secondColumn: 'Nota: 70%' },
			{ label: 'De 5% a 15% del total pagado históricamente', firstColumn: '40%', secondColumn: 'Nota: 0%' },
			{ label: 'Mayores a 15%', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '05) [%] Con reprogramaciones [Histórico]',
		fields: [
			{ label: '[Sin reprogramación]', firstColumn: '100%', secondColumn: 'Nota: 0%' },
			{ label: '[%] con reprogramaciones >= 01 días', firstColumn: '', secondColumn: 'Nota:' },
			{ label: 'De 0% a 5% del total reprogram. de los últimos 9 meses', firstColumn: '70%', secondColumn: 'Nota: 70%' },
			{ label: 'De 5% a 10% del total reprogram. de los últimos 9 meses', firstColumn: '40%', secondColumn: 'Nota: 0%' },
			{ label: 'Mayores a 10%', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '06) Meses Abonados / 09 meses',
		fields: [
			{ label: '[0 a 3 meses abonados]', firstColumn: '0%', secondColumn: 'Nota: 0%' },
			{ label: '[3 a 6 meses abonados]', firstColumn: '50%', secondColumn: 'Nota: 10%' },
			{ label: '[6 a 9 meses abonados]', firstColumn: '100%', secondColumn: 'Nota: 100%' }
		]
	}
];

export const DATA_CORPORATIVE = [
	{
		label: "Corporative",
		firstColumn: "US$",
		secondColumn: "150"
	},
	{
		label: "Corporative",
		firstColumn: "US$",
		secondColumn: "100"
	},
	{
		label: "Corporative",
		firstColumn: "US$",
		secondColumn: "50"
	}
];

export const DATA_SCORING = [
	{
		label: 'Scoring',
		firstColumn: 'A+',
		secondColumn: 'Finexo: 170%'
	},
	{
		label: 'Scoring',
		firstColumn: 'B+',
		secondColumn: 'Finexo: 100%'
	},
	{
		label: 'Scoring',
		firstColumn: 'C+',
		secondColumn: 'Finexo: 100%'
	},
	{
		label: 'Scoring',
		firstColumn: 'A',
		secondColumn: 'Finexo: 150%'
	},
	{
		label: 'Scoring',
		firstColumn: 'B',
		secondColumn: 'Finexo: 100%'
	},
	{
		label: 'Scoring',
		firstColumn: 'C',
		secondColumn: 'Finexo: 100%'
	},
	{
		label: 'Scoring',
		firstColumn: 'A-',
		secondColumn: 'Finexo: 120%'
	},
	{
		label: 'Scoring',
		firstColumn: 'B-',
		secondColumn: 'Finexo: 100%'
	},
	{
		label: 'Scoring',
		firstColumn: 'C-',
		secondColumn: 'Finexo: 100%'
	}
];

export const DATA_CONSULTA_SUNAT = [
	{
		title: '01) Años en el Rubro [Histórico]',
		fields: [
			{ label: '3 a 6 años', firstColumn: '10%', secondColumn: 'Nota: 0%' },
			{ label: '< 6 a 10 años', firstColumn: '50%', secondColumn: 'Nota: 100%' },
			{ label: '< 10 años a más', firstColumn: '100%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '02) Deuda Coactiva',
		fields: [
			{ label: '[Sin deuda]', firstColumn: '100%', secondColumn: 'Nota: 100%' },
			{ label: 'Hasta s/ 5M', firstColumn: '50%', secondColumn: 'Nota: 0%' },
			{ label: 'Mayor a s/ 5M', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '03) Omisiones Tributarias',
		fields: [
			{ label: 'Sin omisiones', firstColumn: '100%', secondColumn: 'Nota: 100%' },
			{ label: 'Hasta s/ 5M', firstColumn: '50%', secondColumn: 'Nota: 0%' },
			{ label: 'Mayor a s/ 5M', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '04) # De trabajadores',
		fields: [
			{ label: '1 - 10 trabajadores', firstColumn: '10%', secondColumn: 'Nota: 0%' },
			{ label: '11 - 50 trabajadores', firstColumn: '50%', secondColumn: 'Nota: 50%' },
			{ label: '51 a más trabajadores', firstColumn: '100%', secondColumn: 'Nota: 100%' }
		]
	}
];


export const DATA_TOP_10_MIL = [
	{
		title: '01) Ranking Top 10 Mil en 2023',
		fields: [
			{ label: 'Dentro de Top 1000', firstColumn: '100%', secondColumn: 'Nota: 100%' },
			{ label: 'Entre Top 1001 a 2000', firstColumn: '0%', secondColumn: 'Nota: 70%' },
			{ label: 'Top 2000 en adelante', firstColumn: '0%', secondColumn: 'Nota: 25%' }
		]
	},
	{
		title: '02) Años dentro del TOP 10 Mil',
		fields: [
			{ label: 'Menor a 4 años', firstColumn: '0%', secondColumn: 'Nota: 50%' },
			{ label: 'De 4 a 8 años', firstColumn: '70%', secondColumn: 'Nota: 70%' },
			{ label: 'Mayor a 8 años', firstColumn: '0%', secondColumn: 'Nota: 100%' }
		]
	},
	{
		title: '03) Años dentro del TOP Mil',
		fields: [
			{ label: 'Menor a 4 años', firstColumn: '0%', secondColumn: 'Nota: 70%' },
			{ label: 'De 4 a 8 años', firstColumn: '85%', secondColumn: 'Nota: 85%' },
			{ label: 'Mayor a 8 años', firstColumn: '0%', secondColumn: 'Nota: 100%' }
		]
	},
	{
		title: '04) Grupo Económico',
		fields: [
			{ label: 'Pertenece', firstColumn: '100%', secondColumn: 'Nota: 0%' },
			{ label: 'No pertenece', firstColumn: '0%', secondColumn: 'Nota: 0%' }
		]
	},
	{
		title: '05) Sector de la Empresa',
		fields: [
			{ label: 'Riesgo Bajo', firstColumn: '0%', secondColumn: 'Nota: 100%' },
			{ label: 'Riesgo Medio', firstColumn: '0%', secondColumn: 'Nota: 80%' },
			{ label: 'Riesgo Alto', firstColumn: '40%', secondColumn: 'Nota: 40%' },
			{ label: 'Riesgo Muy Alto', firstColumn: '0%', secondColumn: 'Nota: 10%' }
		]
	},
	{
		title: '06) Tendencia Ventas [últimos 5 años] [Dollar*]',
		fields: [
			{ label: 'Descendente', firstColumn: '0%', secondColumn: 'Nota: 100%' },
			{ label: 'Volatil', firstColumn: '15%', secondColumn: 'Nota: 0%' },
			{ label: 'Constante', firstColumn: '0%', secondColumn: 'Nota: 60%' },
			{ label: 'Ascendente', firstColumn: '0%', secondColumn: 'Nota: 100%' }
		]
	}
];

export const DATA_SENTINEL = [
	{
		title: '01 ) Calificación SBS',
		fields: [
			{
				label: 'Calificación [NOR]',
				firstColumn: '0%',
				secondColumn: '0%',
				thirdColumn: 'Nota: 100%'
			},
			{
				label: 'Calificación [CPP]',
				firstColumn: '0%',
				secondColumn: '0%',
				thirdColumn: 'Nota: 100%'
			},
			{
				label: 'Calificación [DEF]',
				firstColumn: '0%',
				secondColumn: '0%',
				thirdColumn: 'Nota: 100%'
			},
			{
				label: 'Calificación [DUD]',
				firstColumn: '0%',
				secondColumn: '0%',
				thirdColumn: 'Nota: 100%'
			},
			{
				label: 'Calificación [PER]',
				firstColumn: '0%',
				secondColumn: '0%',
				thirdColumn: 'Nota: 100%'
			}
		],
		childs: []
	},
	{
		title: "02 ) CRED. DIRECTOS [S/ .000] Vigentes + Vencidos",
		fields: [],
		childs: [
			{
				title: "a ) CREDITOS VIGENTES",
				childs: [
					{
						title: "a1 ) Descuentos",
						fields: [
							{
								label: 'No tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							},
							{
								label: 'Si tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							}
						],
						childs: []
					},
					{
						title: "a2 ) Factoring",
						fields: [
							{
								label: 'No tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							},
							{
								label: 'Si tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							}
						],
						childs: []
					},
					{
						title: "a3 ) Crédito COMEX",
						fields: [
							{
								label: 'No tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							},
							{
								label: 'Si tiene Historial',
								firstColumn: '0%',
								secondColumn: 'Nota: 0%',
							}
						],
						childs: []
					},
				],
				fields: []
			},
			{
				title: "b ) CREDITOS VENCIDOS",
				childs: [],
				fields: [
					{
						label: 'No tiene Vencidos',
						firstColumn: '0%',
						secondColumn: 'Nota: 0%',
					},
					{
						label: 'De 0% a 2% de crédito directo',
						firstColumn: '0%',
						secondColumn: 'Nota: 0%',
					},
					{
						label: 'De 2% a 5% de crédito directo',
						firstColumn: '0%',
						secondColumn: 'Nota: 0%',
					},
					{
						label: 'Mayores a 5% de crédito directo',
						firstColumn: '0%',
						secondColumn: 'Nota: 0%',
					}
				]
			}
		]
	},
	{
		title: "03 ) Otros vencidos",
		fields: [],
		childs: [{
			title: "a ) Protestos sin regularizar",
			childs: [],
			fields: [
				{
					label: 'No tiene Protestos',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				},
				{
					label: 'Si tiene Protestos',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				}
			]
		},
		{
			title: "c ) Deuda Tributaria",
			childs: [],
			fields: [
				{
					label: 'No tiene Deuda Tributaria',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				},
				{
					label: 'Si tiene Deuda Tributaria',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				}
			]
		},
		{
			title: "d ) Deuda Laboral",
			childs: [],
			fields: [
				{
					label: 'No tiene Deuda Laboral',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				},
				{
					label: 'Si tiene Deuda Laboral',
					firstColumn: '0%',
					secondColumn: 'Nota: 0%',
				}
			]
		}]
	}
];