import { useState } from 'react';
import { format } from 'date-fns';
import { Menu, Transition } from '@headlessui/react';
import { DotsVerticalIcon, PencilIcon, TrashIcon, CheckIcon, ClockIcon } from '@heroicons/react/outline';

type Priority = 'high' | 'medium' | 'low';

interface TaskItemProps {
  id: string;
  title: string;
  description?: string;
  dueDate?: Date;
  priority: Priority;
  project?: string;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

const priorityColors = {
  high: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  low: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
};

const priorityLabels = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export default function TaskItem({
  id,
  title,
  description,
  dueDate,
  priority,
  project,
  completed,
  onToggleComplete,
  onDelete,
  onEdit,
}: TaskItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${completed ? 'opacity-70' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start">
        <button
          onClick={() => onToggleComplete(id)}
          className={`mt-1 flex-shrink-0 h-5 w-5 rounded border ${
            completed 
              ? 'bg-indigo-600 border-indigo-600 flex items-center justify-center'
              : 'border-gray-300 dark:border-gray-600'
          }`}
          aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {completed && <CheckIcon className="h-4 w-4 text-white" />}
        </button>
        
        <div className="ml-3 flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-medium ${completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
              {title}
            </h3>
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[priority]}`}>
                {priorityLabels[priority]}
              </span>
              {(isHovered || window.innerWidth < 640) && (
                <Menu as="div" className="relative inline-block text-left">
                  <Menu.Button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <DotsVerticalIcon className="h-5 w-5" aria-hidden="true" />
                  </Menu.Button>
                  <Transition
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => onEdit(id)}
                              className={`${
                                active ? 'bg-gray-100 dark:bg-gray-700' : ''
                              } group flex w-full items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200`}
                            >
                              <PencilIcon className="mr-3 h-4 w-4 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                              Edit
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => onDelete(id)}
                              className={`${
                                active ? 'bg-red-50 dark:bg-red-900/20' : ''
                              } group flex w-full items-center px-4 py-2 text-sm text-red-700 dark:text-red-400`}
                            >
                              <TrashIcon className="mr-3 h-4 w-4 text-red-500 group-hover:text-red-700 dark:group-hover:text-red-400" />
                              Delete
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>
              )}
            </div>
          </div>
          
          {description && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
              {description}
            </p>
          )}
          
          <div className="mt-2 flex flex-wrap items-center text-xs text-gray-500 dark:text-gray-400 space-x-4">
            {dueDate && (
              <div className="flex items-center">
                <ClockIcon className="mr-1 h-3.5 w-3.5" />
                <span>{format(new Date(dueDate), 'MMM d, yyyy h:mm a')}</span>
              </div>
            )}
            {project && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                {project}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
