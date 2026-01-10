from setuptools import setup, find_packages

setup(
    name='cybersec-odyssey',
    version='1.0.0',
    description='CyberSec Odyssey CLI Tool',
    author='CyberSec Odyssey',
    packages=find_packages(),
    install_requires=[
        'click>=8.0.0',
    ],
    entry_points={
        'console_scripts': [
            'cybersec-odyssey=cybersec_odyssey.main:main',
        ],
    },
)

