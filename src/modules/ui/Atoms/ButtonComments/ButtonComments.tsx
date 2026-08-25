import { MessageTextIcon } from '@global/icons';

interface Props {
	coment: number;
	onclick?: () => void;
}

export const ButtonComments = ({ coment, onclick }: Props) => {
	return (
		<button
			onClick={onclick}
			className={`${coment > 0 ? 'btn-comments' : 'btn-comments-void'} w-[69%] flex-col`}
			style={{ fontSize: '10px' }}>
			<span>Comentarios</span>
			<span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
				<MessageTextIcon sx={{ fontSize: '12px' }} />
				({coment})
			</span>
		</button>
	);
};
