import DetailsCard from '@/components/ui/DetailsCard';
import { deleteUser } from '@/lib/actions';
import { getUserById } from '@/lib/data';

const DeletePage = async ({ params }) => {
    const param = await params;
    const { data: user } = await getUserById(param.id);

    return (
        <div className='w-full min-h-[calc(100vh-65px)] px-5 flex items-center justify-center'>
            <DetailsCard user={user} deleteUser={deleteUser}/>
        </div>
    );
};

export default DeletePage;
