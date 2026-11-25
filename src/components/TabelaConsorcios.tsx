import React, { useEffect, useState, useMemo } from "react";
import {
	useReactTable,
	getCoreRowModel,
	flexRender,
} from "@tanstack/react-table";
import axios from "axios";

// Definindo a interface para os dados do veículo
interface Veiculo {
	id: string;
	categoria: string;
	valor_credito: string;
	entrada: string;
	parcelas: string;
	valor_parcela: string;
	reserva: string;
	taxa: string;
	fundo: string;
	administradora: string;
}

export default function TabelaVeiculos() {
	const [dados, setDados] = useState<Veiculo[]>([]);
	const [categoriaFiltro, setCategoriaFiltro] = useState("");
	const [valorCreditoFiltro, setValorCreditoFiltro] = useState("");

	useEffect(() => {
		axios
			.get(
				"https://cors-anywhere.herokuapp.com/https://contempladas.lanceconsorcio.com.br/"
			)
			.then((res) => setDados(res.data))
			.catch((err) => console.error("Erro ao buscar dados", err));
	}, []);

	const dadosFiltrados = useMemo(() => {
		return dados.filter((item) => {
			const categoria = item.categoria || "";
			const valorCredito = item.valor_credito || "";

			const categoriaMatch = categoria
				.toLowerCase()
				.includes(categoriaFiltro.toLowerCase());
			const valorCreditoMatch = valorCredito
				.toLowerCase()
				.includes(valorCreditoFiltro.toLowerCase());

			return categoriaMatch && valorCreditoMatch;
		});
	}, [dados, categoriaFiltro, valorCreditoFiltro]);

	const columns = useMemo(
		() => [
			{
				header: "ID",
				accessorKey: "id",
			},
			{
				header: "Categoria",
				accessorKey: "categoria",
			},
			{
				header: "Valor Crédito",
				accessorKey: "valor_credito",
				cell: (info: any) => formatarMoeda(info.getValue()),
			},
			{
				header: "Entrada",
				accessorKey: "entrada",
				cell: (info) => formatarMoeda(info.getValue()),
			},
			{
				header: "Parcelas",
				accessorKey: "parcelas",
			},
			{
				header: "Valor Parcela",
				accessorKey: "valor_parcela",
				cell: (info) => formatarMoeda(info.getValue()),
			},
			{
				header: "Reserva",
				accessorKey: "reserva",
			},
			{
				header: "Taxa",
				accessorKey: "taxa",
				cell: (info) => formatarMoeda(info.getValue()),
			},
			{
				header: "Fundo",
				accessorKey: "fundo",
				cell: (info) => formatarMoeda(info.getValue()),
			},
			{
				header: "Administradora",
				accessorKey: "administradora",
			},
		],
		[]
	);

	const table = useReactTable({
		data: dadosFiltrados,
		columns,
		getCoreRowModel: getCoreRowModel(),
	});

	function formatarMoeda(valor: string) {
		if (typeof valor === "string") {
			valor = valor.replace(/\./g, "").replace(",", ".");
		}

		const numero = Number(valor);

		if (isNaN(numero)) return "R$ 0,00";

		return numero.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		});
	}

	return (
		<div className="p-6 max-w-screen-xl mx-auto">
			<h2 className="text-2xl font-bold mb-6">Tabela de Veículos</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
				<input
					type="text"
					placeholder="Filtrar por categoria"
					value={categoriaFiltro}
					onChange={(e) => setCategoriaFiltro(e.target.value)}
					className="p-2 border rounded"
				/>
				<input
					type="text"
					placeholder="Filtrar por valor crédito"
					value={valorCreditoFiltro}
					onChange={(e) => setValorCreditoFiltro(e.target.value)}
					className="p-2 border rounded"
				/>
			</div>

			<div className="overflow-x-auto">
				<table className="min-w-full table-auto border-collapse">
					<thead className="bg-gray-100">
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<th key={header.id} className="p-2 border-b text-left">
										{flexRender(
											header.column.columnDef.header,
											header.getContext()
										)}
									</th>
								))}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows.map((row) => (
							<tr key={row.id} className="hover:bg-gray-50">
								{row.getVisibleCells().map((cell) => (
									<td key={cell.id} className="p-2 border-b">
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
