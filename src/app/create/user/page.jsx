import CreateForm from '@/components/ui/CreateForm';
import { createUser } from '@/lib/actions';

const AddUserPage = () => {
    return (
        <div className='w-full min-h-[calc(100vh-65px)] px-5 flex items-center justify-center'>
            <CreateForm createUser={createUser} />
        </div>
    );
};

export default AddUserPage;
