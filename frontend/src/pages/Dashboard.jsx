import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LogOut, Plus, Trash2, CheckCircle2, Clock, AlertCircle, LayoutDashboard, User as UserIcon, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../utils/api';

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', description: '', status: 'pending' });
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        if (!storedUser || !token) {
            navigate('/login');
            return;
        }
        setUser(JSON.parse(storedUser));
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data);
        } catch (err) {
            console.error('Error fetching tasks', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const createTask = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await API.post('/tasks', newTask);
            setNewTask({ title: '', description: '', status: 'pending' });
            setIsModalOpen(false);
            fetchTasks();
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await API.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const updateStatus = async (id, currentStatus) => {
        const nextStatus = currentStatus === 'pending' ? 'in-progress' : currentStatus === 'in-progress' ? 'completed' : 'pending';
        try {
            await API.put(`/tasks/${id}`, { status: nextStatus });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-8 font-sans">
            <nav className="flex items-center justify-between mb-12 glass p-4 rounded-2xl max-w-7xl mx-auto shadow-2xl">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-600 p-2 rounded-lg">
                        <LayoutDashboard className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-xl font-bold hidden md:block tracking-tight text-white/90">TaskSphere</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                        <UserIcon className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium">{user?.name} <span className="text-blue-500/80 text-[10px] uppercase ml-1">({user?.role})</span></span>
                    </div>
                    <button onClick={handleLogout} className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all cursor-pointer text-white/60">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-1">Your Dashboard</h2>
                        <p className="text-white/40 text-sm">Manage and track your daily tasks</p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="btn-primary shadow-lg shadow-blue-600/20">
                        <Plus className="w-5 h-5" /> Create New Task
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {tasks.map((task) => (
                            <motion.div
                                key={task._id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="glass p-6 rounded-2xl hover:border-white/20 transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-start justify-between mb-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${task.status === 'completed' ? 'bg-green-500/10 text-green-500' :
                                                task.status === 'in-progress' ? 'bg-yellow-500/10 text-yellow-500' :
                                                    'bg-blue-500/10 text-blue-500'
                                            }`}>
                                            {task.status.replace('-', ' ')}
                                        </span>
                                        <button onClick={() => deleteTask(task._id)} className="text-white/20 hover:text-red-500 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{task.title}</h3>
                                    <p className="text-white/50 text-sm line-clamp-3 mb-4">{task.description}</p>
                                </div>
                                <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
                                    <div className="flex items-center gap-2 text-[11px] text-white/30">
                                        <Clock className="w-3 h-3" />
                                        {new Date(task.createdAt).toLocaleDateString()}
                                        {user?.role === 'admin' && <span className="text-blue-500 italic ml-1">— {task.user?.name}</span>}
                                    </div>
                                    <button onClick={() => updateStatus(task._id, task.status)} className="p-2 hover:bg-white/5 rounded-lg transition-all">
                                        <CheckCircle2 className={`w-5 h-5 ${task.status === 'completed' ? 'text-green-500' : 'text-white/20'}`} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {tasks.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 text-white/20">
                            <AlertCircle className="w-12 h-12 mb-4" />
                            <p className="text-lg font-medium">No tasks found. Create one to get started!</p>
                        </div>
                    )}
                </div>
            </main>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="glass max-w-lg w-full p-8 rounded-3xl relative z-10 shadow-2xl">
                            <h3 className="text-2xl font-bold mb-6">Create New Task</h3>
                            <form onSubmit={createTask} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/60">Title</label>
                                    <input type="text" required className="input-field" placeholder="E.g. Setup Database Schema" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/60">Description</label>
                                    <textarea required rows={4} className="input-field resize-none" placeholder="Describe the task details..." value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-medium">Cancel</button>
                                    <button type="submit" disabled={submitting} className="flex-1 btn-primary">{submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Task"}</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
