from django.contrib import admin
from .models import Card
from django import forms

class CardAdminForm(forms.ModelForm):
    LABEL_CHOICES = [
        ('work', 'Работа'),
        ('urgent', 'Срочно'),
        ('education', 'Обучение'),
        ('deployment', 'Деплой'),
        ('personal', 'Личное'),
        ('health', 'Здоровье'),
    ]
    
    labels_widget = forms.MultipleChoiceField(
        choices=LABEL_CHOICES,
        widget=forms.CheckboxSelectMultiple,
        required=False,
        label='Метки'
    )
    
    class Meta:
        model = Card
        fields = '__all__'
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance and self.instance.labels:
            self.fields['labels_widget'].initial = self.instance.labels
    
    def save(self, commit=True):
        instance = super().save(commit=False)
        instance.labels = self.cleaned_data['labels_widget']
        if commit:
            instance.save()
        return instance

@admin.register(Card)
class CardAdmin(admin.ModelAdmin):
    list_display = ['title', 'column', 'created_by', 'order', 'due_date']
    list_filter = ['column__board', 'created_at', 'due_date']
    search_fields = ['title', 'description', 'created_by__username']
    filter_horizontal = ['assigned_to']
