
#include <iostream>
using namespace std;

// introduction class:
class Introduction
{

protected:
    // Properties:
    string name;
    string fatherName;
    string address;
    int age;

    // constructer:
public:
    Introduction(string name, string fatherName, int age, string address)
    {
        this->name = name;
        this->address = address;
        this->fatherName = fatherName;
        this->age = age;
    }

    // Method to show

    virtual void show()
    {
        cout << "The Name is " << this->name << endl;
        cout << "The FatherName is " << this->fatherName << endl;
        cout << "The Address is " << this->address << endl;
        cout << "The Age is " << this->age << endl;
    }

    // distructure
    virtual ~Introduction()
    {
        cout << "The Distructure is Called here" << endl;
    }
};

// Inheritance from parent class To child

class Teacher : public Introduction
{
    // properties
protected:
    int salary;
    string subject;
static int count;

    // constructer
public:
    Teacher(string name, string fatherName, int age, string address, int salary, string subject) : Introduction(name, fatherName, age, address)
    {
        this->salary = salary;
        this->subject = subject;
        this->count++;

    }

    void show() override
    {

        cout << "The Subject is" << this->salary << endl;
        cout << "The Subject is " << this->subject << endl;
        Introduction::show();
    }

    // distructure
    virtual ~Teacher()
    {
        cout << "The Distructure is Called here" << endl;
    };

    // setter of salary
    void salarySetter(int updatedSalary)
    {
        if (updatedSalary > 0)
        {
            this->salary = updatedSalary;
        }
        else
        {
            cout << "Please Provider The Salary Above Than Zero" << endl;
        }
    }

    // getter

    int getterSalary()
    {
        return this->salary;
    }

    
    //The teacher count using static Keyword

    void showTeacherCount(){
        cout<<"The Teacher Count is "<<Teacher::count<<endl;

    }


    // Define the Friend funtions
    friend void Display(Teacher obj);
};

// display the teacher code ot the uses to show it



// it is showing the Teacher counter:

void Display(Teacher obj)
{

    cout << "The Teacher Salary is " << obj.salary << endl;
    cout << "he Teacher Subject is " << obj.subject << endl;
}

int Teacher::count=0;

int main()
{


    Teacher object1("Umar", "khan", 2, "Speen Dhand Bar Qamber Khale", 200000, "Coder");
    
    object1.showTeacherCount();
    
    
    object1.show();
    object1.salarySetter(-23);
    
    int getSalary = object1.getterSalary();
    cout << "Salary From The Getter is " << getSalary << endl;
    
    Display(object1);
    
    
    Teacher object2("Umar", "khan", 2, "Speen Dhand Bar Qamber Khale", 200000, "Coder");
    object2.showTeacherCount();
    object2.show();






    return 0;
}
