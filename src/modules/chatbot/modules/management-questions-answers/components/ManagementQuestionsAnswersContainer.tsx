'use client';

import { useState, useEffect } from 'react';
import { FilterBoxQuestionsAnswers } from './FilterBoxQuestionsAnswers/FilterBoxQuestionsAnswers';
import { QuestionsAnswersTable } from './QuestionsAnswersTable/QuestionsAnswersTable';
import { getListCategories } from '../services/services-question.service';
import { formatCategoriesResponse } from '../adapter/categories.adapter';
import { useQuery } from "@tanstack/react-query";

export const ManagementQuestionsAnswersContainer = () => {
	
	const { data: dataCategories = [] } = useQuery({
		queryKey: ['getListCategories'],
		queryFn: async () => {
			const raw = await getListCategories();
			return formatCategoriesResponse(raw.data);
		},
		staleTime: Infinity,
	});

	const optionsCategories = dataCategories.map((cat: any) => ({
		label: cat.name,
		value: cat.id,
	}));

	return (
		<div className='space-y-4'>
			<FilterBoxQuestionsAnswers optionsCategories={optionsCategories} />
			<QuestionsAnswersTable optionsCategories={optionsCategories} />
		</div>
	);
};
