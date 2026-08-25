import { create } from 'zustand';
import { ManagementQuestionsAnswers } from '../schemas/management-questions-answers.schema';

interface QuestionData {
	id?: string | number;
	question?: string;
	answer?: string;
	isFaq?: boolean;
	category: {
		id: number;
		name: string;
  	};
	responsible?: string;
	date?: string;
	
	name?: string;
    isFrequent?: boolean;
    isClientOnly?: boolean;
    createdBy?: string;
    active?: boolean;
    faq?: string;
    state?: boolean;
    status?: boolean;
	dateCreated?: string;
}

const INITIAL_QUESTION_DATA: QuestionData = {
  id: "",
  question: "",
  answer: "",
  isFaq: false,
  category: {
    id: 0,
    name: "",
  },
  responsible: "",
  date: "",
  name: "",
  isFrequent: false,
  isClientOnly: false,
  createdBy: "",
  active: true,
  faq: "",
  state: false,
  status: false,
};


interface CategoryOption {
	label: string;
	value: string;
}

interface PropsActions {
	data?: QuestionData,
	editable?: boolean;
	newQuestion?: boolean;
	categoriesOptions?: CategoryOption[];
}

interface QuestionsModalStore {
	isOpen: boolean;
	isEditable: boolean;
	isNewQuestion: boolean;
	currentQuestion: QuestionData;
	currentCategoriesOptions: CategoryOption[];
	setCategoriesOptions: (options: CategoryOption[]) => void;
	openModal: ({ data, editable, categoriesOptions, newQuestion }: PropsActions) => void;
	closeModal: () => void;
}

export const useQuestionsModalStore = create<QuestionsModalStore>((set) => ({
	isOpen: false,
	isEditable: false,
	isNewQuestion: false,
	currentQuestion: INITIAL_QUESTION_DATA,
	currentCategoriesOptions: [],
	setCategoriesOptions: (options) => set({ currentCategoriesOptions: options }),

	openModal: ({ data, editable = false, categoriesOptions = [], newQuestion = false }) => {
		console.log('Abriendo modal con data:', data, 'editable:', editable, 'categoriesOptions:', categoriesOptions);
		set({
			isOpen: true,
			isEditable: editable,
			isNewQuestion: newQuestion,
			currentQuestion: data ? { ...INITIAL_QUESTION_DATA, ...data } : INITIAL_QUESTION_DATA,
      		// currentCategoriesOptions: categoriesOptions.length ? categoriesOptions : [],
	});
	},
	closeModal: () => {
		set({
			isOpen: false,
			isEditable: false,
			currentQuestion: INITIAL_QUESTION_DATA
		});
	},
}));


const INITIAL_VALUES_URL_PARAMS = {
	page: 1,
	size: 5,
};

const INITIAL_VALUES_BODY_REQUEST: ManagementQuestionsAnswers = {
	searchByQuestion: "",
	searchByAnswer: "",
	searchByCategory: "",
	searchByResponsible: "",
	status: "",
};

interface State {
	urlParams: {
		page: number;
		size: number;
	};
	bodyRequest: ManagementQuestionsAnswers;
}

interface Actions {
	setUrlParams: (data: Partial<State["urlParams"]>) => void;
	setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
	reset: () => void;
}

export const useConsultQuestions = create<State & Actions>()(
	(set, get) => ({
		urlParams: {
			...INITIAL_VALUES_URL_PARAMS,
		},
		bodyRequest: {
			...INITIAL_VALUES_BODY_REQUEST,
		},
		setUrlParams: (newData: Partial<State["urlParams"]>) => {
			set(() => ({ ...get(), urlParams: { ...get().urlParams, ...newData } }));
		},
		setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
			set(() => ({
				...get(),
				bodyRequest: { ...get().bodyRequest, ...newData },
			}));
		},
		reset: () => {
			set(() => ({
				...get(),
				urlParams: INITIAL_VALUES_URL_PARAMS,
				bodyRequest: INITIAL_VALUES_BODY_REQUEST,
			}));
		},
	})
);
