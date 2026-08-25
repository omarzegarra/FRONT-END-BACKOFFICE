import { IUser } from 'modules/users/interfaces/user-interface';
import React from 'react';
import { formatUserDetails } from '../adarpet/format-user-details.adapter';

const UserDetailsList = ({ user }: { user: IUser }) => {
	const userDetails = formatUserDetails(user);

	return (
		<ul className='mt-[30px] text-blue-400 space-y-4 lg:max-w-full lg:mx-auto'>
			{userDetails.map((detail, index) => (
				<li
					key={index}
					className='flex justify-between text-sm px-1.5 pb-[5px] border-b border-[#E5E5E8]'>
					<span className='font-medium'>{detail.label}:</span>
					<span className='font-normal'>{detail.value}</span>
				</li>
			))}
		</ul>
	);
};

export default UserDetailsList;
